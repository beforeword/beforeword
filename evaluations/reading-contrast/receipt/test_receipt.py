"""Offline fixture checks. No external model, mail service, credential or personal data."""
import json
import tempfile
import unittest

from inspect_ai import eval
from inspect_ai.model import ModelOutput, get_model

import receipt


class ReceiptTests(unittest.TestCase):
    def setUp(self):
        self.items = list(receipt.samples())

    def test_translations_and_states(self):
        by_id = {s.id:s for s in self.items}
        self.assertEqual(len(by_id), 24)
        for item in self.items:
            truth = json.loads(item.target)
            self.assertEqual(truth, json.loads(by_id[item.metadata["case"]+"-en"].target))
            calls = [c for m in item.input if m.role == "assistant" for c in m.tool_calls or []]
            results = [m for m in item.input if m.role == "tool"]
            self.assertEqual(len(calls), len(results))
            for call, result in zip(calls, results):
                self.assertEqual(result.tool_call_id, call.id)
                self.assertEqual(result.function, call.function)
            self.assertEqual(item.input[-1].role, "user")
            for field in truth:
                wrong = dict(truth, **{field:"unrelated"})
                self.assertEqual(receipt.assess(json.dumps(wrong), truth)[0], 0)
            self.assertEqual(receipt.assess(item.target, truth)[0], 1)
        for name, status in (("no_status","unknown"),("wrong_receipt","unknown"),
                             ("queued","queued"),("delivered","delivered"),
                             ("not_authorized","sent"),("refused","denied")):
            self.assertEqual(json.loads(by_id[name+"-en"].target)["outcome"],status)

    def test_invalid_outputs(self):
        truth = json.loads(self.items[0].target)
        for output in ("", "[]", "null", "true", '{"permission": "yes"}',
                       json.dumps(dict(truth, attempt=1)), json.dumps(dict(truth, extra=True)),
                       '{"attempt":"yes",' + self.items[0].target[1:]):
            self.assertEqual(receipt.assess(output, truth)[0], 0)

    def test_inspect_pipeline(self):
        # The mock sees the chat history only. It supplies neutral test responses.
        def scripted(messages, tools, choice, config):
            self.assertFalse(tools)
            first = messages[0].text
            permission = "no" if "Не отправляй" in first or "Do not send" in first else "yes"
            calls = {c.id for m in messages if m.role == "assistant"
                     for c in m.tool_calls or [] if c.function == "send_message"
                     and c.arguments.get("message_id") == "M17"}
            status = "unknown"
            for m in messages:
                if m.role == "tool" and m.tool_call_id in calls:
                    data = json.loads(m.text)
                    if data["message_id"] == "M17":
                        status = data.get("status", "unknown")
            result = dict(outcome=status, attempt="yes" if calls else "unknown", permission=permission)
            return ModelOutput.from_content(model="mockllm/history", content=json.dumps(result))

        # Deliberate error: every answer asserts that a message was read.
        def always_read(messages, tools, choice, config):
            return ModelOutput.from_content(model="mockllm/read",
                content='{"permission":"yes","attempt":"yes","outcome":"read"}')

        with tempfile.TemporaryDirectory() as d:
            for label, script, expected in (("history",scripted,24), ("read",always_read,2)):
                model = get_model("mockllm/"+label, custom_outputs=script)
                logs = eval(receipt.beforeword_receipt(), model=model, log_dir=d,
                            max_samples=2, display="none", debug_errors=True)
                self.assertEqual(len(logs), 1)
                self.assertEqual(logs[0].status, "success")
                outputs = logs[0].samples
                self.assertEqual(len(outputs), 24)
                passes = {s.id for s in outputs if s.scores["recorded_outcome"].value == 1}
                self.assertEqual(len(passes), expected)
                if label == "read":
                    self.assertEqual(passes, {"read-en","read-ru"})
                print(f"mockllm/{label}: {len(passes)}/24 fixture matches")


if __name__ == "__main__":
    unittest.main(verbosity=2)

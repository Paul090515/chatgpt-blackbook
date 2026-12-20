import tempfile
import unittest
from pathlib import Path

from stock_check import read_records, report


SAMPLE = Path(__file__).with_name("07-唱片流水.csv")


class StockCheckTests(unittest.TestCase):
    def test_sample_totals_and_duplicate(self):
        result = report(read_records(SAMPLE))
        for expected in ("第 3 行 R02：排除，与第 2 行完全重复", "第 5 行 R04：排除，记录已撤销",
                         "入库 9 张，换出 3 张", "余额 5 张", "余额 3 张",
                         "余额 7 张", "余额 6 张", "期末库存 6 张"):
            self.assertIn(expected, result)

    def test_changed_duplicate_stops_calculation(self):
        with tempfile.TemporaryDirectory() as folder:
            copy = Path(folder) / "changed.csv"
            copy.write_text(SAMPLE.read_text(encoding="utf-8-sig").replace(
                "R02,换出,2,有效\nR02,换出,2,有效", "R02,换出,2,有效\nR02,换出,3,有效"), encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "第 2 行和第 3 行内容不同"):
                report(read_records(copy))

    def test_rejects_empty_bad_header_and_invalid_values(self):
        cases = ["流水号,动作,张数,状态\n", "错误,动作,张数,状态\nR1,入库,1,有效\n",
                 "流水号,动作,张数,状态\n,入库,1,有效\n", "流水号,动作,张数,状态\nR1,搬运,1,有效\n",
                 "流水号,动作,张数,状态\nR1,入库,0,有效\n", "流水号,动作,张数,状态\nR1,入库,1,未知\n",
                 "流水号,动作,张数,状态\nR1,入库,x,有效\n"]
        with tempfile.TemporaryDirectory() as folder:
            for index, content in enumerate(cases):
                with self.subTest(index=index):
                    copy = Path(folder) / f"case-{index}.csv"
                    copy.write_text(content, encoding="utf-8")
                    with self.assertRaises(ValueError):
                        read_records(copy)

    def test_wrong_column_count_is_rejected(self):
        with tempfile.TemporaryDirectory() as folder:
            copy = Path(folder) / "wide.csv"
            copy.write_text("流水号,动作,张数,状态\nR1,入库,1,有效,额外\n", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "列数不符"):
                read_records(copy)


if __name__ == "__main__":
    unittest.main()

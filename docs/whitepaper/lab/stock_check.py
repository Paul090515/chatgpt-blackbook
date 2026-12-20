#!/usr/bin/env python3
"""核对唱片进出流水，重复或冲突的数据会在计算前拦截。"""

import csv
import sys


HEADER = ["流水号", "动作", "张数", "状态"]
ALLOWED = {"动作": {"入库", "换出"}, "状态": {"有效", "已撤销"}}


def read_records(path):
    records = []
    try:
        with open(path, encoding="utf-8-sig", newline="") as source:
            reader = csv.DictReader(source)
            if reader.fieldnames != HEADER:
                raise ValueError("表头须为：" + ",".join(HEADER))
            for row in reader:
                # 练习用不含表头的数据行号，便于和原题对照。
                line = reader.line_num - 1
                if None in row or any(row.get(key) is None for key in HEADER):
                    raise ValueError(f"第 {line} 行列数不符")
                if any(not row[key].strip() for key in HEADER):
                    raise ValueError(f"第 {line} 行含空白字段")
                if row["动作"] not in ALLOWED["动作"] or row["状态"] not in ALLOWED["状态"]:
                    raise ValueError(f"第 {line} 行动作或状态无效")
                try:
                    count = int(row["张数"])
                except ValueError as exc:
                    raise ValueError(f"第 {line} 行张数须为正整数") from exc
                if count <= 0 or str(count) != row["张数"]:
                    raise ValueError(f"第 {line} 行张数须为正整数")
                records.append((line, row))
    except (OSError, UnicodeError, csv.Error) as exc:
        raise ValueError(f"无法读取 CSV：{exc}") from exc
    if not records:
        raise ValueError("CSV 没有数据行")

    seen = {}
    for line, row in records:
        key = row["流水号"]
        if key in seen and seen[key][1] != row:
            raise ValueError(f"流水号 {key} 冲突：第 {seen[key][0]} 行和第 {line} 行内容不同")
        seen.setdefault(key, (line, row))
    return records


def report(records):
    balance = incoming = outgoing = 0
    seen = {}
    lines = []
    for line, row in records:
        key = row["流水号"]
        if key in seen:
            lines.append(f"第 {line} 行 {key}：排除，与第 {seen[key]} 行完全重复")
            continue
        seen[key] = line
        if row["状态"] == "已撤销":
            lines.append(f"第 {line} 行 {key}：排除，记录已撤销")
            continue
        count = int(row["张数"])
        if row["动作"] == "入库":
            incoming += count
            balance += count
        else:
            outgoing += count
            balance -= count
        lines.append(f"第 {line} 行 {key}：计入{row['动作']} {count} 张，余额 {balance} 张")
    return "\n".join(lines + [f"入库 {incoming} 张，换出 {outgoing} 张", f"期末库存 {balance} 张"])


def main(argv):
    if len(argv) != 2:
        print("用法：python3 stock_check.py 07-唱片流水.csv", file=sys.stderr)
        return 2
    try:
        print(report(read_records(argv[1])))
    except ValueError as exc:
        print(f"错误：{exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))

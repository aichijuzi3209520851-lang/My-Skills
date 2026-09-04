# -*- coding: utf-8 -*-
"""提取 docx 全文文本（含表格内文字），用于读取周总结素材与校验填写结果。

用法:
    python extract_docx_text.py 文件1.docx [文件2.docx ...]

依赖: 仅 Python 标准库，无需第三方包。
"""
import sys
import zipfile
from xml.etree import ElementTree as ET

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"


def read_docx(path):
    with zipfile.ZipFile(path) as z:
        with z.open("word/document.xml") as f:
            root = ET.parse(f).getroot()
    lines = []
    for para in root.iter(W + "p"):
        texts = [t.text for t in para.iter(W + "t") if t.text]
        lines.append("".join(texts))
    return "\n".join(lines)


def main():
    if len(sys.argv) < 2:
        print("用法: python extract_docx_text.py 文件1.docx [文件2.docx ...]")
        sys.exit(1)
    for path in sys.argv[1:]:
        print("=" * 60)
        print("FILE:", path)
        print("=" * 60)
        try:
            print(read_docx(path))
        except Exception as e:
            print("ERROR:", e)
        print()


if __name__ == "__main__":
    main()

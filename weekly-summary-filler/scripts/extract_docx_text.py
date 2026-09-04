# -*- coding: utf-8 -*-
"""提取 docx 全文文本（含表格内文字），用于读取周总结素材与校验填写结果。

用法:
    python extract_docx_text.py [--coords] 文件1.docx [文件2.docx ...]

加 --coords 时，表格内段落带「[表t 行r 列c]」坐标前缀，便于逐格核对；
默认（不带该参数）与旧版一致，输出纯文本。

依赖: 仅 Python 标准库，无需第三方包。
"""
import sys
import zipfile
from xml.etree import ElementTree as ET

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"


def para_text(para):
    return "".join(t.text for t in para.iter(W + "t") if t.text)


def read_docx(path, coords=False):
    with zipfile.ZipFile(path) as z:
        with z.open("word/document.xml") as f:
            root = ET.parse(f).getroot()
    if not coords:
        return "\n".join(para_text(p) for p in root.iter(W + "p"))
    lines = []
    body = root.find(W + "body")
    ti = 0
    for block in body:
        if block.tag == W + "p":
            lines.append(para_text(block))
        elif block.tag == W + "tbl":
            ti += 1
            for ri, tr in enumerate(block.findall(W + "tr"), 1):
                for ci, tc in enumerate(tr.findall(W + "tc"), 1):
                    for p in tc.findall(W + "p"):
                        lines.append("[表{} 行{} 列{}] {}".format(ti, ri, ci, para_text(p)))
    return "\n".join(lines)


def main():
    args = sys.argv[1:]
    coords = False
    if args and args[0] == "--coords":
        coords = True
        args = args[1:]
    if not args:
        print("用法: python extract_docx_text.py [--coords] 文件1.docx [文件2.docx ...]")
        sys.exit(1)
    for path in args:
        print("=" * 60)
        print("FILE:", path)
        print("=" * 60)
        try:
            print(read_docx(path, coords))
        except Exception as e:
            print("ERROR:", e)
        print()


if __name__ == "__main__":
    main()

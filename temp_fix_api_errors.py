from pathlib import Path
import re

root = Path.cwd()
pattern = re.compile(r'catch\(err\) \{\n(?P<indent>[ \t]*)console\.log\(err\)\n(?P<indent2>[ \t]*)\}')
for path in root.glob('client/**/api-*.js'):
    text = path.read_text(encoding='utf-8')
    def repl(m):
        indent = m.group('indent')
        return f"catch(err) {{\n{indent}console.error(err)\n{indent}return {{ error: err.message or 'Network request failed' }}\n{indent}}}"
    new_text, count = pattern.subn(repl, text)
    if count > 0:
        path.write_text(new_text, encoding='utf-8')
        print(f'Updated {path} ({count} replacements)')

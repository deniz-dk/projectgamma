"""Turn the private question bank (bank.json, kept OUTSIDE this public repo) into SQL for gamma.questions.

    python3 tools/qs_import.py /path/to/bank.json /path/to/out-dir [parts]

Writes out-dir/qs-import-01.sql, -02.sql, ... (each under 1.5 MB, so each fits one SQL editor run).
Every statement is an upsert by question id, and questions missing from bank.json are hidden rather than deleted,
so a re-import never drops anyone's attempts. Never commit the output.
"""
import json, pathlib, sys

BODY = ('secT', 'lead', 'stem', 'opts', 'ans', 'key', 'exp', 'sec', 'n', 'also', 'hide', 'lwk')


def lit(s):
    return "'" + str(s).replace("'", "''") + "'"


def main():
    bank, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
    if out.resolve().is_relative_to(pathlib.Path(__file__).resolve().parent.parent):
        sys.exit('qs_import: write the SQL outside the repo (it holds the questions)')
    Q = json.loads(bank.read_text(encoding='utf-8'))
    out.mkdir(parents=True, exist_ok=True)
    rows = []
    for q in Q:
        body = {k: q[k] for k in BODY if q.get(k) not in (None, '', [])}
        course = 'principles-of-medicine-1' if q['block'].startswith('pom-') else 'foundations-of-medicine'  # Gamma's course ids (content/med/catalog.json)
        wk = q.get('lwk') or q.get('wk')
        rows.append('(' + ','.join([
            lit(q['id']), lit(course), lit(q['block']), str(int(wk)) if wk else 'null',
            lit(q['lec']) if q.get('lec') else 'null', str(int(q['secI'])) if q.get('lec') else 'null',
            lit(q['src']), lit(q['skill']), lit(q['kind']),
            lit(json.dumps(body, ensure_ascii=False, separators=(',', ':')).replace('\\u0000', '')) + '::jsonb',
            'true' if q.get('hide') else 'false']) + ')')
    head = ('insert into gamma.questions (id, course, block, wk, lec, sec_i, src, skill, kind, body, hidden) values\n')
    tail = ('\non conflict (id) do update set course = excluded.course, block = excluded.block, wk = excluded.wk, lec = excluded.lec, '
            'sec_i = excluded.sec_i, src = excluded.src, skill = excluded.skill, kind = excluded.kind, body = excluded.body, '
            'hidden = excluded.hidden, updated_at = now();\n')
    files, cur, size = [], [], 0
    if len(sys.argv) > 3:  # a set number of files, for pasting into the SQL editor
        n = int(sys.argv[3])
        k = -(-len(rows) // n)
        files = [rows[i:i + k] for i in range(0, len(rows), k)]
    for r in rows if not files else []:
        if cur and size + len(r) > 1_400_000:
            files.append(cur)
            cur, size = [], 0
        cur.append(r)
        size += len(r.encode('utf-8'))
    if cur:
        files.append(cur)
    for i, f in enumerate(files, 1):
        (out / f'qs-import-{i:02d}-of-{len(files):02d}.sql').write_text(f'-- Question Suite questions, part {i} of {len(files)} ({len(f)} questions). Run in Supabase > SQL Editor.\n' + head + ',\n'.join(f) + tail, encoding='utf-8')
    ids = ','.join(lit(q['id']) for q in Q)
    (out / f'qs-import-{len(files) + 1:02d}-hide-missing.sql').write_text(
        f'update gamma.questions set hidden = true, updated_at = now() where id not in ({ids}) and not hidden;\n', encoding='utf-8')
    print(f'{len(rows)} questions in {len(files)} file(s), plus one that hides questions no longer in the bank')


if __name__ == '__main__':
    main()

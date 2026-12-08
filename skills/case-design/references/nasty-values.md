# Nasty values

**Read when** you need good bad data quickly. Choose by what the field *means*; do not paste the whole list.

| Kind | Values |
|---|---|
| **Count** | 0, 1, 2, many, limit − 1, limit, limit + 1, page size, page size + 1 |
| **Integer** | −1, 2,147,483,647 and +1, 9,007,199,254,740,993 (JavaScript loses it) |
| **Money** | 0.01, 0.005, 1.005, 0.1 + 0.2, negative, currency with no decimals (JPY) and with three (KWD) |
| **Split** | 10.00 among 3 people: where does the last cent go? |
| **Name** | O'Brien, José typed as one or two code points, 李, one letter, 200 letters, "Null", leading space |
| **Text** | empty, only spaces, emoji 👩‍👩‍👧 (one symbol, many code points), right-to-left text, line breaks, tab, `%`, `\`, `"` |
| **Markup and injection** | `<b>x</b>`, `{{7*7}}`, `' OR '1'='1`, `=1+1` (opens as a formula in a spreadsheet) |
| **Email** | a+b@x.co, UPPER@x.co against upper@x.co, trailing space |
| **Date** | 29 Feb, 31 → next month, 31 Dec 23:59:59, year 1900, far future, the hour that does not exist and the hour that happens twice when clocks change |
| **Time zone** | user in +13 and server in −8; +05:45; same instant, different day |
| **File** | 0 bytes, huge, wrong extension, no extension, `../x`, same name twice, name with `é` |
| **List** | empty, one, duplicates, already sorted, reversed, one enormous item, null inside |
| **Id** | not found, someone else's, deleted, right format but wrong type |
| **JSON** | missing key, null, extra key, number as text, deep nesting |
| **Network** | slow, reset half-way, 200 with an error inside, reply lost after success, same reply twice |
| **Locale** | `1.234,56`, Turkish İ/i, plurals with more than two forms, German text 40% longer |
| **User** | double click, back button, two tabs, paste, autofill, session expired mid-form |

Only use injection values on systems you are cleared to test.

**Deeper:** `techniques.md`.

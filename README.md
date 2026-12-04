# Sittu Book

A printable A4 catalog of installment items, in Sinhala.

- Edit `data.js`. Each section has a page number, an installment (`amount` x `months`), an optional free item, and items. Item images are `images/<id>.png`.
- Open `index.html` directly or through GitHub Pages. Printing gives a single A4 sheet; no print settings need changing.
- Run `node --test` to check that every referenced image exists and item ids are unique.

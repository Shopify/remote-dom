---
'@remote-dom/polyfill': patch
---

Convert the index passed to `DOMTokenList.item()` the way Web IDL converts an `unsigned long`, so a fractional index like `1.5` resolves to the token at index `1` instead of returning `null`, and `NaN` or infinite indices resolve to index `0`.

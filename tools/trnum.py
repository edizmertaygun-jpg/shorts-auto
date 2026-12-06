"""Türkçe sayı → yazı (0-999999). TTS'in sayıyı doğru okuması için."""
ONES = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"]
TENS = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"]


def _below1000(n):
    s = ""
    h, r = divmod(n, 100)
    if h:
        s += ("" if h == 1 else ONES[h] + " ") + "yüz"
    t, o = divmod(r, 10)
    parts = [p for p in (s, TENS[t], ONES[o]) if p]
    return " ".join(parts)


def words(n):
    if n == 0:
        return "sıfır"
    th, r = divmod(n, 1000)
    out = []
    if th:
        out.append(("" if th == 1 else _below1000(th) + " ") + "bin")
    if r:
        out.append(_below1000(r))
    return " ".join(out)


if __name__ == "__main__":
    for n in (3524, 3896, 4058, 5137, 1000, 2100):
        print(n, words(n))

(() => {
    const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    const NUMBERS = "0123456789"
    const SYMBOLS = "~`!@#$%^&*()_-+={[}]|:,;<>.?/"

    const els = {
        first: document.getElementById("firstPassword-el"),
        second: document.getElementById("secondPassword-el"),
        allowNumbers: document.getElementById("allowNumbers"),
        allowSymbols: document.getElementById("allowSymbols"),
        length: document.getElementById("passwordLength"),
        generateBtn: document.getElementById("genBtn"),
        fields: document.querySelector(".fields"),
    }

    function clampInt(rawValue, min, max, fallback) {
        const value = Number.parseInt(String(rawValue), 10)
        if (!Number.isFinite(value)) return fallback
        return Math.min(max, Math.max(min, value))
    }

    function buildCharSet() {
        let set = LETTERS
        if (els.allowNumbers.checked) set += NUMBERS
        if (els.allowSymbols.checked) set += SYMBOLS
        return set
    }

    function getRandomInt(maxExclusive) {
        if (!Number.isFinite(maxExclusive) || maxExclusive <= 0) {
            throw new Error("Invalid maxExclusive")
        }

        const cryptoObj = window.crypto || window.msCrypto
        if (!cryptoObj?.getRandomValues) {
            return Math.floor(Math.random() * maxExclusive)
        }

        const uint32 = new Uint32Array(1)
        const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive
        let n
        do {
            cryptoObj.getRandomValues(uint32)
            n = uint32[0]
        } while (n >= limit)
        return n % maxExclusive
    }

    function generatePassword(length, charSet) {
        let out = ""
        for (let i = 0; i < length; i++) {
            out += charSet[getRandomInt(charSet.length)]
        }
        return out
    }

    function normalizeLengthInput() {
        const min = clampInt(els.length.min, 0, Number.MAX_SAFE_INTEGER, 6)
        const max = clampInt(els.length.max, min, Number.MAX_SAFE_INTEGER, 32)
        const value = clampInt(els.length.value, min, max, 15)
        els.length.value = String(value)
        return value
    }

    function setPasswords() {
        const length = normalizeLengthInput()
        const charSet = buildCharSet()
        els.first.value = generatePassword(length, charSet)
        els.second.value = generatePassword(length, charSet)
    }

    async function copyText(text) {
        const trimmed = String(text || "").trim()
        if (!trimmed) return false

        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(trimmed)
                return true
            }
        } catch {
            // fallback below
        }

        try {
            const textarea = document.createElement("textarea")
            textarea.value = trimmed
            textarea.setAttribute("readonly", "")
            textarea.style.position = "fixed"
            textarea.style.opacity = "0"
            document.body.appendChild(textarea)
            textarea.select()
            textarea.setSelectionRange(0, textarea.value.length)
            const ok = document.execCommand("copy")
            textarea.remove()
            return ok
        } catch {
            return false
        }
    }

    function flashButtonText(button, text, ms = 1200) {
        const original = button.textContent
        button.textContent = text
        window.setTimeout(() => {
            button.textContent = original
        }, ms)
    }

    // Events
    els.generateBtn.addEventListener("click", setPasswords)
    els.length.addEventListener("blur", normalizeLengthInput)

    // Event delegation for copy buttons
    els.fields.addEventListener("click", async (event) => {
        const button = event.target.closest("button.copy")
        if (!button) return

        const targetId = button.dataset.target
        const input = document.getElementById(targetId)
        const ok = await copyText(input?.value)
        flashButtonText(button, ok ? "Copied!" : "Empty")
    })
})()
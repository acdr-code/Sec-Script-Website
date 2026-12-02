
(() => {
    if (!window.hljs) {
        console.error("[SecScript] Highlight.js failed to load.");
        return;
    }

    hljs.registerLanguage("secscript", (hljs) => ({
        name: "SecScript",

        keywords: {
            keyword: [
                "let", "be", "if", "else",
                "while", "for", "in",
                "function", "return",
                "import", "from",
                "try", "except"
            ],

            built_in: [
                "dns",
                "ipValidity",
                "ipVer",
                "ipfirstUseAddr",
                "ipRange",
                "ipUseRangeNum",
                "out",
                "cookieInspect",
                "redirectInspect"
            ],

            literal: [
                "true", "false", "null", "none"
            ]
        },

        contains: [
            hljs.COMMENT("#", "$"),
            hljs.C_LINE_COMMENT_MODE,
            hljs.C_BLOCK_COMMENT_MODE,
            hljs.QUOTE_STRING_MODE,
            hljs.APOS_STRING_MODE,
            hljs.NUMBER_MODE,

            {
                className: "operator",
                begin: /[+\-*\/%=<>!]+/
            },

            {
                className: "punctuation",
                begin: /[()[\]{}.,]/
            }
        ]
    }));

    document.querySelectorAll(
        "code.language-secscript, code.language-python"
    ).forEach(element => {
        hljs.highlightElement(element);
    });

    console.log("[SecScript] Syntax highlighting initialized.");
})();

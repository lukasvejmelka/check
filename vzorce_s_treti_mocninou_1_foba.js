window.registerDataset({
    meta: {
        id: "FOBA",
        name: "Vzorce s třetí mocninou 1",
        description: "FOBA pokročilé vzorce na talíři"
    },
    chapters: [
        {
            title: "I. Umocněte pomocí vzorce",
            color: "text-indigo-400",
            problems: [
                { id: 1, type: "expressions", statement: "(x+y)^3", answer: "x^3 + 3x^2y + 3xy^2 + y^3", steps: "(x+y)^3 = x^3 + 3\\cdot x^2\\cdot y + 3\\cdot x\\cdot y^2 + y^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{x^3 + 3x^2y + 3xy^2 + y^3}}}" },
                { id: 2, type: "expressions", statement: "(x+2)^3", answer: "x^3 + 6x^2 + 12x + 8", steps: "(x+2)^3 = x^3 + 3x^2\\cdot 2 + 3x\\cdot 2^2 + 2^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{x^3 + 6x^2 + 12x + 8}}}" },
                { id: 3, type: "expressions", statement: "(2x+y)^3", answer: "8x^3 + 12x^2y + 6xy^2 + y^3", steps: "(2x+y)^3 = (2x)^3 + 3(2x)^2y + 3(2x)y^2 + y^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{8x^3 + 12x^2y + 6xy^2 + y^3}}}" },
                { id: 4, type: "expressions", statement: "(x+1)^3", answer: "x^3 + 3x^2 + 3x + 1", steps: "(x+1)^3 = x^3 + 3x^2\\cdot 1 + 3x\\cdot 1^2 + 1^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{x^3 + 3x^2 + 3x + 1}}}" },
                { id: 5, type: "expressions", statement: "(3x+2)^3", answer: "27x^3 + 54x^2 + 36x + 8", steps: "(3x+2)^3 = (3x)^3 + 3(3x)^2\\cdot 2 + 3(3x)\\cdot 2^2 + 2^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{27x^3 + 54x^2 + 36x + 8}}}" },
                { id: 6, type: "expressions", statement: "(2a+1)^3", answer: "8a^3 + 12a^2 + 6a + 1", steps: "(2a+1)^3 = (2a)^3 + 3(2a)^2\\cdot 1 + 3(2a)\\cdot 1^2 + 1^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{8a^3 + 12a^2 + 6a + 1}}}" },
                { id: 7, type: "expressions", statement: "(x-y)^3", answer: "x^3 - 3x^2y + 3xy^2 - y^3", steps: "(x-y)^3 = x^3 - 3\\cdot x^2\\cdot y + 3\\cdot x\\cdot y^2 - y^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{x^3 - 3x^2y + 3xy^2 - y^3}}}" },
                { id: 8, type: "expressions", statement: "(x-2)^3", answer: "x^3 - 6x^2 + 12x - 8", steps: "(x-2)^3 = x^3 - 3x^2\\cdot 2 + 3x\\cdot 2^2 - 2^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{x^3 - 6x^2 + 12x - 8}}}" },
                { id: 9, type: "expressions", statement: "(2y-x)^3", answer: "8y^3 - 12xy^2 + 6x^2y - x^3", steps: "(2y-x)^3 = (2y)^3 - 3(2y)^2x + 3(2y)x^2 - x^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{8y^3 - 12xy^2 + 6x^2y - x^3}}}" },
                { id: 10, type: "expressions", statement: "(3x-2)^3", answer: "27x^3 - 54x^2 + 36x - 8", steps: "(3x-2)^3 = (3x)^3 - 3(3x)^2\\cdot 2 + 3(3x)\\cdot 2^2 - 2^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{27x^3 - 54x^2 + 36x - 8}}}" },
                { id: 11, type: "expressions", statement: "(2a-1)^3", answer: "8a^3 - 12a^2 + 6a - 1", steps: "(2a-1)^3 = (2a)^3 - 3(2a)^2\\cdot 1 + 3(2a)\\cdot 1^2 - 1^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{8a^3 - 12a^2 + 6a - 1}}}" },
                { id: 12, type: "expressions", statement: "(3-2b)^3", answer: "27 - 54b + 36b^2 - 8b^3", steps: "(3-2b)^3 = 3^3 - 3\\cdot 3^2(2b) + 3\\cdot 3(2b)^2 - (2b)^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{27 - 54b + 36b^2 - 8b^3}}}" },
                { id: 13, type: "expressions", statement: "(1+z)^3", answer: "1 + 3z + 3z^2 + z^3", steps: "(1+z)^3 = 1^3 + 3\\cdot 1^2\\cdot z + 3\\cdot 1\\cdot z^2 + z^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{1 + 3z + 3z^2 + z^3}}}" },
                { id: 14, type: "expressions", statement: "(uv-1)^3", answer: "u^3v^3 - 3u^2v^2 + 3uv - 1", steps: "(uv-1)^3 = (uv)^3 - 3(uv)^2\\cdot 1 + 3(uv)\\cdot 1^2 - 1^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{u^3v^3 - 3u^2v^2 + 3uv - 1}}}" },
                { id: 15, type: "expressions", statement: "(2+xy)^3", answer: "8 + 12xy + 6x^2y^2 + x^3y^3", steps: "(2+xy)^3 = 2^3 + 3\\cdot 2^2(xy) + 3\\cdot 2(xy)^2 + (xy)^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{8 + 12xy + 6x^2y^2 + x^3y^3}}}" },
                { id: 16, type: "expressions", statement: "(1-\\sqrt[3]{x})^3", answer: "1 - 3\\sqrt[3]{x} + 3\\sqrt[3]{x^2} - x", steps: "(1-\\sqrt[3]{x})^3 = 1^3 - 3\\cdot 1^2\\sqrt[3]{x} + 3\\cdot 1(\\sqrt[3]{x})^2 - (\\sqrt[3]{x})^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{1 - 3\\sqrt[3]{x} + 3\\sqrt[3]{x^2} - x}}}" },
                { id: 17, type: "expressions", statement: "(\\sqrt[3]{x} + \\sqrt[3]{y})^3", answer: "x + 3\\sqrt[3]{x^2y} + 3\\sqrt[3]{xy^2} + y", steps: "(\\sqrt[3]{x} + \\sqrt[3]{y})^3 = (\\sqrt[3]{x})^3 + 3(\\sqrt[3]{x})^2\\sqrt[3]{y} + 3\\sqrt[3]{x}(\\sqrt[3]{y})^2 + (\\sqrt[3]{y})^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{x + 3\\sqrt[3]{x^2y} + 3\\sqrt[3]{xy^2} + y}}}" }
            ]
        },
        {
            title: "II. Pokud lze, přepište na mocninu dvojčlenu",
            color: "text-blue-400",
            problems: [
                { id: 18, type: "expressions", statement: "y^3 + 6y^2 + 12y + 8", answer: "(y+2)^3", steps: "y^3 + 6y^2 + 12y + 8 = y^3 + 3y^2\\cdot 2 + 3y\\cdot 2^2 + 2^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(y+2)^3}}}" },
                { id: 19, type: "expressions", statement: "y^3 - 9y^2 + 9y - 27", answer: "\\text{nelze rozložit}", steps: "" },
                { id: 20, type: "expressions", statement: "x^3 + 3x^2 + 3x + 1", answer: "(x+1)^3", steps: "x^3 + 3x^2 + 3x + 1 = x^3 + 3x^2\\cdot 1 + 3x\\cdot 1^2 + 1^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(x+1)^3}}}" },
                { id: 21, type: "expressions", statement: "8a^3 + 36a^2b + 54ab^2 + 27b^3", answer: "(2a+3b)^3", steps: "8a^3 + 36a^2b + 54ab^2 + 27b^3 = (2a)^3 + 3(2a)^2(3b) + 3(2a)(3b)^2 + (3b)^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(2a+3b)^3}}}" },
                { id: 22, type: "expressions", statement: "27m^3 - 27m^2n + 9mn^2 - n^3", answer: "(3m-n)^3", steps: "27m^3 - 27m^2n + 9mn^2 - n^3 = (3m)^3 - 3(3m)^2n + 3(3m)n^2 - n^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(3m-n)^3}}}" },
                { id: 23, type: "expressions", statement: "64p^3 + 48p^2 + 12p + 1", answer: "(4p+1)^3", steps: "64p^3 + 48p^2 + 12p + 1 = (4p)^3 + 3(4p)^2\\cdot 1 + 3(4p)\\cdot 1^2 + 1^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(4p+1)^3}}}" },
                { id: 24, type: "expressions", statement: "125x^3 - 300x^2y + 240xy^2 - 64y^3", answer: "(5x-4y)^3", steps: "125x^3 - 300x^2y + 240xy^2 - 64y^3 = (5x)^3 - 3(5x)^2(4y) + 3(5x)(4y)^2 - (4y)^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(5x-4y)^3}}}" },
                { id: 25, type: "expressions", statement: "8a^3b^3 - 36a^2b^2c - 54abc^2 - 27c^3", answer: "\\text{nelze rozložit}", steps: "" }
            ]
        },
        {
            title: "III. Rozložte v součin podle vzorce",
            color: "text-emerald-400",
            problems: [
                { id: 26, type: "expressions", statement: "x^3 - 27", answer: "(x-3)(x^2+3x+9)", steps: "x^3 - 27 = x^3 - 3^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(x-3)(x^2+3x+9)}}}" },
                { id: 27, type: "expressions", statement: "8-a^3", answer: "(2-a)(4+2a+a^2)", steps: "8-a^3 = 2^3 - a^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(2-a)(4+2a+a^2)}}}" },
                { id: 28, type: "expressions", statement: "64u^3 - 27v^3", answer: "(4u-3v)(16u^2+12uv+9v^2)", steps: "64u^3 - 27v^3 = (4u)^3 - (3v)^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(4u-3v)(16u^2+12uv+9v^2)}}}" },
                { id: 29, type: "expressions", statement: "x^3+y^3", answer: "(x+y)(x^2-xy+y^2)", steps: "x^3+y^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(x+y)(x^2-xy+y^2)}}}" },
                { id: 30, type: "expressions", statement: "1+x^3", answer: "(1+x)(1-x+x^2)", steps: "1+x^3 = 1^3 + x^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(1+x)(1-x+x^2)}}}" },
                { id: 31, type: "expressions", statement: "8+27m^3", answer: "(2+3m)(4-6m+9m^2)", steps: "8+27m^3 = 2^3 + (3m)^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(2+3m)(4-6m+9m^2)}}}" },
                { id: 32, type: "expressions", statement: "m^3-n^3", answer: "(m-n)(m^2+mn+n^2)", steps: "m^3-n^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(m-n)(m^2+mn+n^2)}}}" },
                { id: 33, type: "expressions", statement: "1-x^3", answer: "(1-x)(1+x+x^2)", steps: "1-x^3 = 1^3 - x^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(1-x)(1+x+x^2)}}}" },
                { id: 34, type: "expressions", statement: "a^3+1", answer: "(a+1)(a^2-a+1)", steps: "a^3+1 = a^3 + 1^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(a+1)(a^2-a+1)}}}" },
                { id: 35, type: "expressions", statement: "125x^3 -1", answer: "(5x-1)(25x^2+5x+1)", steps: "125x^3 - 1 = (5x)^3 - 1^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(5x-1)(25x^2+5x+1)}}}" },
                { id: 36, type: "expressions", statement: "125+z^3", answer: "(5+z)(25-5z+z^2)", steps: "125+z^3 = 5^3 + z^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(5+z)(25-5z+z^2)}}}" },
                { id: 37, type: "expressions", statement: "8-27g^3", answer: "(2-3g)(4+6g+9g^2)", steps: "8-27g^3 = 2^3 - (3g)^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(2-3g)(4+6g+9g^2)}}}" },
                { id: 38, type: "expressions", statement: "x^3+8", answer: "(x+2)(x^2-2x+4)", steps: "x^3+8 = x^3 + 2^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(x+2)(x^2-2x+4)}}}" }
            ]
        },
        {
            title: "IV. Umocňujte podle vzorců -- směs",
            color: "text-amber-400",
            problems: [
                { id: 39, type: "expressions", statement: "(3m - 4n)^2", answer: "9m^2 - 24mn + 16n^2", steps: "(3m - 4n)^2 = (3m)^2 - 2(3m)(4n) + (4n)^2 = \\bbox[#fde047, 3px]{\\underline{\\underline{9m^2 - 24mn + 16n^2}}}" },
                { id: 40, type: "expressions", statement: "(2x^2 + 5)^3", answer: "8x^6 + 60x^4 + 150x^2 + 125", steps: "(2x^2 + 5)^3 = (2x^2)^3 + 3(2x^2)^2\\cdot 5 + 3(2x^2)\\cdot 5^2 + 5^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{8x^6 + 60x^4 + 150x^2 + 125}}}" },
                { id: 41, type: "expressions", statement: "(4a - 3b)^3", answer: "64a^3 - 144a^2b + 108ab^2 - 27b^3", steps: "(4a - 3b)^3 = (4a)^3 - 3(4a)^2(3b) + 3(4a)(3b)^2 - (3b)^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{64a^3 - 144a^2b + 108ab^2 - 27b^3}}}" },
                { id: 42, type: "expressions", statement: "(\\frac{1}{2}x + 6y)^2", answer: "\\frac{1}{4}x^2 + 6xy + 36y^2", steps: "(\\frac{1}{2}x + 6y)^2 = (\\frac{1}{2}x)^2 + 2(\\frac{1}{2}x)(6y) + (6y)^2 = \\bbox[#fde047, 3px]{\\underline{\\underline{\\frac{1}{4}x^2 + 6xy + 36y^2}}}" },
                { id: 43, type: "expressions", statement: "(5 - 2p^2)^2", answer: "25 - 20p^2 + 4p^4", steps: "(5 - 2p^2)^2 = 5^2 - 2\\cdot 5(2p^2) + (2p^2)^2 = \\bbox[#fde047, 3px]{\\underline{\\underline{25 - 20p^2 + 4p^4}}}" },
                { id: 44, type: "expressions", statement: "(2a^2b - c)^3", answer: "8a^6b^3 - 12a^4b^2c + 6a^2bc^2 - c^3", steps: "(2a^2b - c)^3 = (2a^2b)^3 - 3(2a^2b)^2c + 3(2a^2b)c^2 - c^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{8a^6b^3 - 12a^4b^2c + 6a^2bc^2 - c^3}}}" },
                { id: 45, type: "expressions", statement: "(0{,}3x + 2y)^2", answer: "0{,}09x^2 + 1{,}2xy + 4y^2", steps: "(0{,}3x + 2y)^2 = (0{,}3x)^2 + 2(0{,}3x)(2y) + (2y)^2 = \\bbox[#fde047, 3px]{\\underline{\\underline{0{,}09x^2 + 1{,}2xy + 4y^2}}}" },
                { id: 46, type: "expressions", statement: "(\\sqrt{x} + 2\\sqrt{y})^3", answer: "x\\sqrt{x} + 6x\\sqrt{y} + 12y\\sqrt{x} + 8y\\sqrt{y}", steps: "(\\sqrt{x} + 2\\sqrt{y})^3 = (\\sqrt{x})^3 + 3(\\sqrt{x})^2(2\\sqrt{y}) + 3\\sqrt{x}(2\\sqrt{y})^2 + (2\\sqrt{y})^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{x\\sqrt{x} + 6x\\sqrt{y} + 12y\\sqrt{x} + 8y\\sqrt{y}}}}" }
            ]
        },
        {
            title: "V. Rozkládejte podle vzorců -- směs",
            color: "text-rose-400",
            problems: [
                { id: 47, type: "expressions", statement: "4x^2 - 9y^2", answer: "(2x-3y)(2x+3y)", steps: "4x^2 - 9y^2 = (2x)^2 - (3y)^2 = \\bbox[#fde047, 3px]{\\underline{\\underline{(2x-3y)(2x+3y)}}}" },
                { id: 48, type: "expressions", statement: "16a^2 + 25b^2", answer: "\\text{nelze rozložit}", steps: "" },
                { id: 49, type: "expressions", statement: "27p^3 + 64q^3", answer: "(3p+4q)(9p^2-12pq+16q^2)", steps: "27p^3 + 64q^3 = (3p)^3 + (4q)^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(3p+4q)(9p^2-12pq+16q^2)}}}" },
                { id: 50, type: "expressions", statement: "49 - 36k^2", answer: "(7-6k)(7+6k)", steps: "49 - 36k^2 = 7^2 - (6k)^2 = \\bbox[#fde047, 3px]{\\underline{\\underline{(7-6k)(7+6k)}}}" },
                { id: 51, type: "expressions", statement: "1000m^3 - 1", answer: "(10m-1)(100m^2+10m+1)", steps: "1000m^3 - 1 = (10m)^3 - 1^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(10m-1)(100m^2+10m+1)}}}" },
                { id: 52, type: "expressions", statement: "x^4 - 81", answer: "(x-3)(x+3)(x^2+9)", steps: "x^4 - 81 = (x^2-9)(x^2+9) = \\bbox[#fde047, 3px]{\\underline{\\underline{(x-3)(x+3)(x^2+9)}}}" },
                { id: 53, type: "expressions", statement: "x^2 + 121y^2", answer: "\\text{nelze rozložit}", steps: "" },
                { id: 54, type: "expressions", statement: "8a^3b^3 + 343", answer: "(2ab+7)(4a^2b^2-14ab+49)", steps: "8a^3b^3 + 343 = (2ab)^3 + 7^3 = \\bbox[#fde047, 3px]{\\underline{\\underline{(2ab+7)(4a^2b^2-14ab+49)}}}" }
            ]
        }
    ]
});

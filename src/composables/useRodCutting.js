function parsePrices (text) {
    const parts = String(text ?? "")
      .trim()
      .split(/[,\s;]+/)
      .filter(Boolean)

    const nums = parts.map((x) => Number(x))

    if (nums.some((x) => !Number.isFinite(x))) {
        throw new Error("Цены должны быть числами")
    }

    return nums
}

function solveRodCutting (n, pricesArr) {
    if (!Number.isInteger(n) || n < 0) {
        throw new Error("Длина n должна быть целым числом ≥ 0.")
    }

    if (n === 0) {
        return { maxRevenue: 0, cuts: [], dp: [0], firstCut: [0] }
    }

    const prices = Array(n + 1).fill(-Infinity)

    for (let i = 1; i <= n; i++) {
        const v = pricesArr[i - 1]

        if (Number.isFinite(v)) {
            prices[i] = v
        }
    }

    if (!Number.isFinite(prices[1])) {
        throw new Error("Нужны цены хотя бы начиная с длины 1")
    }

    const dp = Array(n + 1).fill(-Infinity)
    const firstCut = Array(n + 1).fill(0)

    dp[0] = 0

    for (let len = 1; len <= n; len++) {
        let best = -Infinity
        let cutBest = 0

        for (let cut = 1; cut <= len; cut++) {
            if (!Number.isFinite(prices[cut])) {
                continue
            }

            if (!Number.isFinite(dp[len - cut])) {
                continue
            }

            const candidate = prices[cut] + dp[len - cut]

            if (candidate > best) {
                best = candidate
                cutBest = cut
            }
        }

        dp[len] = best
        firstCut[len] = cutBest
    }

    if (!Number.isFinite(dp[n])) {
        throw new Error("Невозможно посчитать: не хватает цен для разрезов")
    }

    // восстановление разрезов
    let cuts = []
    let cur = n

    while (cur > 0) {
        const c = firstCut[cur]

        if (!c) {
            break
        }

        cuts.push(c)
        cur -= c
    }

    return { maxRevenue: dp[n], cuts, dp, firstCut }
}

export function useRodCutting() {
    return {
        parsePrices,
        solveRodCutting,
    }
}
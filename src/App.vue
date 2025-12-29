<template>
  <main class="wrap">
    <h1>Задача о разрезании стержня</h1>

    <section class="card">
      <h2>Ввод начальных условий</h2>

      <div class="row">
        <label class="lbl">Длина стержня (n)</label>
        <input class="input" v-model="nStr" placeholder="Напр: 8" />
      </div>

      <div class="row">
        <label class="lbl">Цены за длины 1..n</label>
        <textarea
            class="input"
            rows="3"
            v-model="pricesStr"
            placeholder="Напр: 1 5 8 9 10 17 17 20"
        />
        <small class="hint">
          Можно через пробел / запятую / точку с запятой. Кол-во цен должно быть ≥ n (или хотя бы покрывать нужные разрезы).
        </small>
      </div>

      <div class="actions">
        <button @click="onSolve">Решить</button>
        <button class="ghost" @click="fillExample">Пример</button>
        <button class="ghost" @click="reset">Сброс</button>
      </div>

      <div v-if="error" class="error">
        <b>Ошибка:</b> {{ error }}
      </div>
    </section>

    <section v-if="solution" class="card">
      <h2>Результат</h2>

      <p><b>Максимальная прибыль:</b> {{ solution.maxRevenue }}</p>
      <p>
        <b>Оптимальный разрез:</b>
        <span v-if="solution.cuts.length">{{ solution.cuts.join(" + ") }}</span>
        <span v-else>не резать (n=0)</span>
      </p>

      <details class="details">
        <summary>Показать таблицу dp (макс. прибыль для каждой длины)</summary>
        <div class="mono">
          <div v-for="(val, idx) in solution.dp" :key="idx">
            dp[{{ idx }}] = {{ val }}
          </div>
        </div>
      </details>
    </section>
  </main>
</template>

<script setup>
import { useRodCutting } from "./composables/useRodCutting"
import { ref } from "vue"

const { parsePrices, solveRodCutting } = useRodCutting()
const nStr = ref('')
const pricesStr = ref('')
const solution = ref(null)
const error = ref('')

function reset() {
  nStr.value = ''
  pricesStr.value = ''
  solution.value = null
  error.value = ''
}

function fillExample() {
  error.value = ''
  solution.value = null
  nStr.value = '8'
  pricesStr.value = '1 5 8 9 10 17 17 20'
}

function onSolve() {
  error.value = ''
  solution.value = null

  try {
    const n = Number(nStr.value)

    if (!Number.isInteger(n)) {
      throw new Error('n должно быть целым числом')
    }

    const prices = parsePrices(pricesStr.value)
    solution.value = solveRodCutting(n, prices)
  } catch (e) {
    error.value = e?.message ?? String(e)
  }
}
</script>
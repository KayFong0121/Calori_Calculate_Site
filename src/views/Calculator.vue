<template>
  <div class="calculator-container">
    <div class="calculator-card">
      <div class="header">
        <h1 class="title">
          <span class="title-icon">🔥</span>
          熱量計算機
        </h1>
        <p class="subtitle">計算您的 BMR 與 TDEE</p>
      </div>

      <form @submit.prevent="calculate" class="form">
        <div class="form-group">
          <label for="gender">性別</label>
          <select id="gender" v-model="formData.gender" required>
            <option value="">請選擇</option>
            <option value="male">男性</option>
            <option value="female">女性</option>
          </select>
        </div>

        <div class="form-group">
          <label for="age">年齡</label>
          <input
            id="age"
            type="number"
            v-model.number="formData.age"
            min="1"
            max="120"
            required
            placeholder="歲"
          />
        </div>

        <div class="form-group">
          <label for="height">身高</label>
          <input
            id="height"
            type="number"
            v-model.number="formData.height"
            min="1"
            max="300"
            required
            placeholder="公分"
          />
        </div>

        <div class="form-group">
          <label for="weight">體重</label>
          <input
            id="weight"
            type="number"
            v-model.number="formData.weight"
            min="1"
            max="500"
            step="0.1"
            required
            placeholder="公斤"
          />
        </div>

        <div class="form-group">
          <label for="activityLevel">活動量</label>
          <select id="activityLevel" v-model="formData.activityLevel" required>
            <option value="">請選擇</option>
            <option value="1.2">久坐不動（幾乎不運動）</option>
            <option value="1.375">輕度活動（每週運動 1-3 天）</option>
            <option value="1.55">中度活動（每週運動 3-5 天）</option>
            <option value="1.725">高度活動（每週運動 6-7 天）</option>
            <option value="1.9">極高度活動（每天劇烈運動）</option>
          </select>
        </div>

        <button type="submit" class="btn-calculate">計算</button>
      </form>

      <div v-if="results" class="results">
        <div class="result-card">
          <h3>BMR (基礎代謝率)</h3>
          <p class="result-value">{{ results.bmr }} 大卡/天</p>
          <p class="result-desc">維持基本生理機能所需的熱量</p>
        </div>

        <div class="result-card">
          <h3>TDEE (總熱量消耗)</h3>
          <p class="result-value">{{ results.tdee }} 大卡/天</p>
          <p class="result-desc">包含日常活動的總熱量消耗</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCalculatorStore } from '../stores/calculator'

const calculatorStore = useCalculatorStore()

const formData = ref({
  gender: '',
  age: null,
  height: null,
  weight: null,
  activityLevel: ''
})

const results = ref(null)

const calculate = () => {
  results.value = calculatorStore.calculate(formData.value)
}
</script>

<style scoped>
.calculator-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 40px 20px;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
  background-size: 200% 200%;
  animation: gradientShift 15s ease infinite;
}

@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.calculator-card {
  background: rgba(15, 23, 42, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 48px;
  box-shadow: 0 20px 80px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1);
  max-width: 500px;
  width: 100%;
  animation: slideUp 0.6s ease-out;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.header {
  text-align: center;
  margin-bottom: 40px;
}

.title {
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, #818cf8 0%, #a78bfa 50%, #f472b6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.title-icon {
  font-size: 2.5rem;
  -webkit-text-fill-color: initial;
  filter: drop-shadow(0 0 8px rgba(129, 140, 248, 0.5));
}

.subtitle {
  color: #cbd5e1;
  font-size: 1.1rem;
  font-weight: 500;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-weight: 600;
  color: #e2e8f0;
  font-size: 0.95rem;
}

.form-group input,
.form-group select {
  padding: 14px 16px;
  border: 2px solid rgba(129, 140, 248, 0.3);
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: rgba(15, 23, 42, 0.8);
  color: #f1f5f9;
  font-family: inherit;
}

.form-group input::placeholder {
  color: #64748b;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #818cf8;
  box-shadow: 0 0 0 4px rgba(129, 140, 248, 0.2);
  transform: translateY(-1px);
  background: rgba(15, 23, 42, 0.95);
}

.form-group select option {
  background: #1e293b;
  color: #f1f5f9;
}

.btn-calculate {
  background: linear-gradient(135deg, #818cf8 0%, #a78bfa 50%, #f472b6 100%);
  color: white;
  border: none;
  padding: 15px;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 10px;
  box-shadow: 0 4px 20px rgba(129, 140, 248, 0.4);
}

.btn-calculate:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(129, 140, 248, 0.6);
}

.btn-calculate:active {
  transform: translateY(0);
}

.results {
  margin-top: 30px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: fadeIn 0.6s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.result-card {
  background: rgba(30, 41, 59, 0.8);
  padding: 28px;
  border-radius: 16px;
  text-align: center;
  border: 2px solid rgba(129, 140, 248, 0.3);
  transition: all 0.3s ease;
  color: #f1f5f9;
}

.result-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(129, 140, 248, 0.3);
  border-color: rgba(129, 140, 248, 0.5);
}

.result-card h3 {
  color: #e2e8f0;
  margin-bottom: 10px;
  font-size: 1.2rem;
  font-weight: 700;
}

.result-value {
  font-size: 2rem;
  font-weight: 700;
  background: linear-gradient(135deg, #818cf8 0%, #a78bfa 50%, #f472b6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 10px 0;
}

.result-desc {
  color: #cbd5e1;
  font-size: 0.9rem;
  margin-top: 8px;
}

@media (max-width: 768px) {
  .calculator-card {
    padding: 32px 24px;
  }

  .title {
    font-size: 2rem;
  }
}
</style>

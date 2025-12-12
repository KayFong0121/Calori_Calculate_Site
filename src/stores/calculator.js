import { defineStore } from 'pinia'

export const useCalculatorStore = defineStore('calculator', {
  state: () => ({
    // Store state if needed
  }),

  actions: {
    /**
     * 計算 BMR (基礎代謝率)
     * 使用 Mifflin-St Jeor 公式
     */
    calculateBMR(gender, age, height, weight) {
      // Mifflin-St Jeor 公式
      // 男性: BMR = 10 × 體重(kg) + 6.25 × 身高(cm) - 5 × 年齡(歲) + 5
      // 女性: BMR = 10 × 體重(kg) + 6.25 × 身高(cm) - 5 × 年齡(歲) - 161
      let bmr = 10 * weight + 6.25 * height - 5 * age

      if (gender === 'male') {
        bmr += 5
      } else if (gender === 'female') {
        bmr -= 161
      }

      return Math.round(bmr)
    },

    /**
     * 計算 TDEE (總熱量消耗)
     * TDEE = BMR × 活動係數
     */
    calculateTDEE(bmr, activityLevel) {
      const tdee = bmr * parseFloat(activityLevel)
      return Math.round(tdee)
    },

    /**
     * 計算 BMR 和 TDEE
     */
    calculate(formData) {
      const { gender, age, height, weight, activityLevel } = formData

      const bmr = this.calculateBMR(gender, age, height, weight)
      const tdee = this.calculateTDEE(bmr, activityLevel)

      return {
        bmr,
        tdee
      }
    }
  }
})

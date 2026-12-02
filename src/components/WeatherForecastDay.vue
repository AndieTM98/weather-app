<script setup>
defineProps({
  day: Object,
  isCelsius: Boolean,
})
</script>

<!-- This code needs to show the weather forecast for the next 3 days -->

<template>
  <div>
    <table>
      <tr>
        <!-- day of the week -->
        <td>{{ new Date(day.date).toLocaleDateString('en-US', { weekday: 'long' }) }}</td>

        <!-- icon -->
        <td>
          <img :src="day.day.condition.icon" alt="icon" width="30" class="mx-auto" />
        </td>

        <!-- high/low temp -->
        <td>
          {{ isCelsius ? day.day.maxtemp_c : day.day.maxtemp_f }} /
          {{ isCelsius ? day.day.mintemp_c : day.day.mintemp_f }}
        </td>

        <!-- condition -->
        <td>{{ day.day.condition.text }}</td>

        <!-- chance of rain -->
        <td>{{ day.day.dailyChanceOfRain }}%</td>

        <!-- chance of snow -->
        <td>{{ day.day.dailyChanceOfSnow }}%</td>
      </tr>
    </table>
  </div>
</template>

<script setup>
defineProps({
  day: Object,
  isCelsius: Boolean,
})
</script>

<template>
  <tr>
    <!-- day of the week -->
    <th scope="row">
      {{ new Date(day.date + 'T00:00').toLocaleDateString('en-US', { weekday: 'long' }) }}
    </th>

    <!-- icon -->
    <td>
      <img :src="day.day.condition.icon" :alt="day.day.condition.text" width="30" />
    </td>

    <!-- condition -->
    <td>{{ day.day.condition.text }}</td>

    <!-- high/low temp -->
    <td>{{ isCelsius ? day.day.maxtemp_c : day.day.maxtemp_f }}°</td>
    <td>{{ isCelsius ? day.day.mintemp_c : day.day.mintemp_f }}°</td>

    <!-- chance of rain -->
    <td>{{ day.day.daily_chance_of_rain }}%</td>

    <!-- chance of snow -->
    <td>{{ day.day.daily_chance_of_snow }}%</td>
  </tr>
</template>

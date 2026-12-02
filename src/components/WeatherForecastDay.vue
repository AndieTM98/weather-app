<script setup>
defineProps({
  day: Object,
})
</script>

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
        <td>{{ day.day.maxTemp }} / {{ day.day.minTemp }}</td>
      </tr>
    </table>
  </div>
</template>

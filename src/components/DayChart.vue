<script setup>
import { computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

// Chart.js only draws the pieces you register, so we need to register the scales, elements, and plugins we use.
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

const props = defineProps({
  place: Object,
  isCelsius: Boolean,
})

// Today's 24 hours. The API sends them already, so toggling C/F needs no new request.
const hours = computed(() => props.place.forecast.forecastday[0].hour)

const unit = computed(() => (props.isCelsius ? '°C' : '°F'))
const temps = computed(() => hours.value.map((h) => (props.isCelsius ? h.temp_c : h.temp_f)))
// Chance of precipitation = whichever is higher, rain or snow
const precip = computed(() => hours.value.map((h) => Math.max(h.chance_of_rain, h.chance_of_snow)))

// "2026-12-03 15:00" -> "3 PM"
const hourLabel = (time) => {
  const h = Number(time.split(' ')[1].split(':')[0])
  return `${h % 12 === 0 ? 12 : h % 12} ${h < 12 ? 'AM' : 'PM'}`
}
const labels = computed(() => hours.value.map((h) => hourLabel(h.time)))

// Where "now" is on the chart, in the place's own local time (9:30 = 9.5)
const nowIndex = computed(() => {
  const [h, m] = props.place.location.localtime.split(' ')[1].split(':').map(Number)
  return h + m / 60
})

// Draws the vertical "Now" line
const nowMarker = {
  id: 'nowMarker',
  afterDatasetsDraw(chart, args, options) {
    const { ctx, chartArea, scales } = chart
    const x = scales.x.getPixelForValue(options.index)
    if (!chartArea || Number.isNaN(x)) return
    ctx.save()
    ctx.strokeStyle = '#555'
    ctx.setLineDash([4, 4])
    ctx.beginPath()
    ctx.moveTo(x, chartArea.top)
    ctx.lineTo(x, chartArea.bottom)
    ctx.stroke()
    ctx.setLineDash([])
    ctx.fillStyle = '#555'
    ctx.font = '12px sans-serif'
    ctx.textAlign = x > chartArea.right - 40 ? 'right' : 'left'
    ctx.fillText('Now', x + (ctx.textAlign === 'left' ? 4 : -4), chartArea.top + 12)
    ctx.restore()
  },
}

const chartData = computed(() => ({
  labels: labels.value,
  datasets: [
    {
      label: `Temperature (${unit.value})`,
      data: temps.value,
      yAxisID: 'temp',
      borderColor: '#d9480f',
      backgroundColor: '#d9480f',
      tension: 0.3,
      pointRadius: 2,
    },
    {
      label: 'Chance of precipitation (%)',
      data: precip.value,
      yAxisID: 'precip',
      borderColor: '#1c6fd1',
      backgroundColor: '#1c6fd1',
      borderDash: [6, 4], // dashed, so the two lines differ by more than color
      tension: 0.3,
      pointRadius: 2,
    },
  ],
}))

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: 'index', intersect: false }, // hover shows both values for that hour
  scales: {
    x: {
      title: { display: true, text: 'Hour (local time)' },
      ticks: { maxTicksLimit: 8, maxRotation: 0 },
    },
    temp: {
      position: 'left',
      title: { display: true, text: `Temperature (${unit.value})` },
    },
    precip: {
      position: 'right',
      min: 0,
      max: 100,
      grid: { drawOnChartArea: false },
      title: { display: true, text: 'Chance of precipitation (%)' },
    },
  },
  plugins: {
    legend: { position: 'bottom' },
    nowMarker: { index: nowIndex.value },
  },
}))

// Plain-text version of the chart for screen readers (design doc: charts have a text summary)
const summary = computed(() => {
  const t = temps.value
  const p = precip.value
  const high = Math.max(...t)
  const low = Math.min(...t)
  const wettest = Math.max(...p)
  const rain =
    wettest === 0
      ? 'No precipitation is expected today.'
      : `The chance of precipitation peaks at ${wettest}% around ${labels.value[p.indexOf(wettest)]}.`
  return (
    `Today's hourly temperature ranges from ${low}${unit.value} around ${labels.value[t.indexOf(low)]} ` +
    `to ${high}${unit.value} around ${labels.value[t.indexOf(high)]}. ${rain}`
  )
})
</script>

<template>
  <div class="day-chart">
    <!-- The chart needs a box with a height -->
    <div class="chart-box">
      <Line
        :data="chartData"
        :options="chartOptions"
        :plugins="[nowMarker]"
        role="img"
        :aria-label="summary"
      />
    </div>
    <p class="chart-summary">{{ summary }}</p>
  </div>
</template>

<style scoped>
.chart-box {
  position: relative;
  height: 300px;
}
</style>

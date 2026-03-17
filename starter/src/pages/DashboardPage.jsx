// src/pages/DashboardPage.jsx
import _ from 'lodash'                        // ❌ полный lodash (73 KB) вместо lodash-es + tree-shaking
import { Line, Bar } from 'react-chartjs-2'   // chart.js тянется целиком
import {
  Chart as ChartJS,
  CategoryScale, LinearScale,
  PointElement, LineElement, BarElement,
  Title, Tooltip, Legend
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend)

const rawData = [12, 45, 28, 67, 34, 89, 56, 23, 78, 45, 90, 61]
const months  = ['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек']

export default function DashboardPage() {
  const total   = _.sum(rawData)
  const avg     = _.mean(rawData).toFixed(1)
  const maxVal  = _.max(rawData)
  const grouped = _.chunk(rawData, 3).map(g => _.mean(g).toFixed(1))

  const lineData = {
    labels: months,
    datasets: [{ label: 'Продажи', data: rawData, borderColor: '#6366f1', tension: 0.4 }]
  }
  const barData = {
    labels: ['Q1','Q2','Q3','Q4'],
    datasets: [{ label: 'Среднее по кварталу', data: grouped, backgroundColor: '#818cf8' }]
  }

  return (
    <div style={{ padding: 32 }}>
      <h1>Dashboard</h1>
      <p>Итого: {total} | Среднее: {avg} | Максимум: {maxVal}</p>
      <div style={{ maxWidth: 600, marginTop: 24 }}>
        <Line data={lineData} />
        <Bar data={barData} style={{ marginTop: 24 }} />
      </div>
    </div>
  )
}

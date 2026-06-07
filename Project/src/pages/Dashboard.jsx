import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Legend,
  Cell
} from "recharts"
const COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#ef4444"]
export function Dashboard({ list, box }) {
  
  
  
  const pending = list.length - box.length
  const productivity = box.length / list.length 
  
  
    return (
        <>
            <div>
                <h1></h1>
                <p>Total task: {list.length}</p>
                <p>Task completed: {box.length}</p>
                <p>pending task: {pending}</p>
                <p>productivity: {Math.round( productivity * 100 )}%</p>
            </div>
            
        </>
    )
}
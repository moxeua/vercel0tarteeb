"use client"

import { motion } from "framer-motion"
import { 
  Users, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"

export function CRMDashboardMockup() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="glass rounded-2xl shadow-premium-lg overflow-hidden border border-border/50">
        {/* Window Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-secondary/30">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-secondary text-xs text-muted-foreground">
            <span>dashboard.tarteeb.io</span>
          </div>
          <div className="w-16" />
        </div>

        {/* Dashboard Content */}
        <div className="p-4 lg:p-6 space-y-4">
          {/* Stats Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <StatCard 
              icon={<Users className="w-4 h-4" />}
              label="Active Leads"
              value="247"
              trend="+12%"
              positive
            />
            <StatCard 
              icon={<TrendingUp className="w-4 h-4" />}
              label="Revenue"
              value="$84.2K"
              trend="+23%"
              positive
            />
            <StatCard 
              icon={<Clock className="w-4 h-4" />}
              label="Response Time"
              value="2.4h"
              trend="-18%"
              positive
            />
            <StatCard 
              icon={<CheckCircle2 className="w-4 h-4" />}
              label="Closed Deals"
              value="34"
              trend="+8%"
              positive
            />
          </div>

          {/* Pipeline Section */}
          <div className="bg-secondary/50 rounded-xl p-4 border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold">Sales Pipeline</h3>
              <button className="p-1 hover:bg-secondary rounded transition-colors">
                <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
            
            <div className="space-y-3">
              <PipelineStage name="Lead" count={45} value="$125K" color="bg-blue-500" width="90%" />
              <PipelineStage name="Qualified" count={28} value="$89K" color="bg-purple-500" width="70%" />
              <PipelineStage name="Proposal" count={15} value="$67K" color="bg-accent" width="50%" />
              <PipelineStage name="Negotiation" count={8} value="$42K" color="bg-orange-500" width="30%" />
              <PipelineStage name="Closed Won" count={12} value="$84K" color="bg-green-500" width="45%" />
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-secondary/50 rounded-xl p-4 border border-border/50">
            <h3 className="text-sm font-semibold mb-3">Recent Activity</h3>
            <div className="space-y-2">
              <ActivityItem 
                avatar="S"
                name="Sarah M."
                action="moved to Qualified"
                time="2m ago"
                color="bg-accent"
              />
              <ActivityItem 
                avatar="A"
                name="Ahmed K."
                action="deal closed"
                time="15m ago"
                color="bg-green-500"
              />
              <ActivityItem 
                avatar="N"
                name="New Lead"
                action="added via form"
                time="1h ago"
                color="bg-blue-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ 
  icon, 
  label, 
  value, 
  trend, 
  positive 
}: { 
  icon: React.ReactNode
  label: string
  value: string
  trend: string
  positive: boolean
}) {
  return (
    <div className="bg-background/80 rounded-lg p-3 border border-border/50">
      <div className="flex items-center justify-between mb-2">
        <div className="text-muted-foreground">{icon}</div>
        <div className={`flex items-center gap-0.5 text-xs ${positive ? 'text-green-600' : 'text-red-500'}`}>
          {positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {trend}
        </div>
      </div>
      <div className="text-lg font-bold">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  )
}

function PipelineStage({ 
  name, 
  count, 
  value, 
  color, 
  width 
}: { 
  name: string
  count: number
  value: string
  color: string
  width: string
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium">{name}</span>
        <span className="text-muted-foreground">{count} leads · {value}</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className={`h-full ${color} rounded-full`}
        />
      </div>
    </div>
  )
}

function ActivityItem({ 
  avatar, 
  name, 
  action, 
  time, 
  color 
}: { 
  avatar: string
  name: string
  action: string
  time: string
  color: string
}) {
  return (
    <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-colors">
      <div className={`w-8 h-8 ${color} rounded-full flex items-center justify-center text-white text-xs font-semibold`}>
        {avatar}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm truncate">
          <span className="font-medium">{name}</span>
          <span className="text-muted-foreground"> {action}</span>
        </p>
      </div>
      <span className="text-xs text-muted-foreground whitespace-nowrap">{time}</span>
    </div>
  )
}

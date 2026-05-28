"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useLanguage } from "@/contexts/language-context"
import { 
  LayoutDashboard, 
  GitBranch, 
  Zap, 
  BarChart3, 
  ListTodo, 
  FileText,
  ChevronRight,
  ChevronLeft
} from "lucide-react"

const showcaseItems = [
  { 
    key: "crm", 
    icon: LayoutDashboard,
    content: <CRMShowcase />
  },
  { 
    key: "pipeline", 
    icon: GitBranch,
    content: <PipelineShowcase />
  },
  { 
    key: "automation", 
    icon: Zap,
    content: <AutomationShowcase />
  },
  { 
    key: "analytics", 
    icon: BarChart3,
    content: <AnalyticsShowcase />
  },
  { 
    key: "tasks", 
    icon: ListTodo,
    content: <TasksShowcase />
  },
  { 
    key: "reports", 
    icon: FileText,
    content: <ReportsShowcase />
  },
]

export function SystemsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const { t, direction } = useLanguage()
  const Chevron = direction === "rtl" ? ChevronLeft : ChevronRight

  return (
    <section 
      id="systems" 
      className="py-24 lg:py-32 bg-secondary/30"
      dir={direction}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            {t("showcase.title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("showcase.subtitle")}
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 lg:gap-4 mb-8 lg:mb-12">
          {showcaseItems.map((item, index) => {
            const Icon = item.icon
            const isActive = activeIndex === index
            return (
              <motion.button
                key={item.key}
                onClick={() => setActiveIndex(index)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  flex items-center gap-2 px-4 lg:px-6 py-2 lg:py-3 rounded-full text-sm font-medium transition-all duration-300
                  ${isActive 
                    ? 'bg-primary text-primary-foreground shadow-premium' 
                    : 'bg-background text-muted-foreground hover:text-foreground border border-border hover:border-accent/50'
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{t(`showcase.${item.key}`)}</span>
              </motion.button>
            )
          })}
        </div>

        {/* Showcase Content */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="glass rounded-2xl lg:rounded-3xl shadow-premium-lg overflow-hidden border border-border/50"
            >
              {showcaseItems[activeIndex].content}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={() => setActiveIndex((prev) => (prev > 0 ? prev - 1 : showcaseItems.length - 1))}
            className="absolute left-2 lg:-left-6 top-1/2 -translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-background border border-border shadow-premium flex items-center justify-center hover:border-accent/50 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setActiveIndex((prev) => (prev < showcaseItems.length - 1 ? prev + 1 : 0))}
            className="absolute right-2 lg:-right-6 top-1/2 -translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-background border border-border shadow-premium flex items-center justify-center hover:border-accent/50 transition-colors"
          >
            <Chevron className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  )
}

function CRMShowcase() {
  return (
    <div className="p-6 lg:p-8">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Contacts List */}
        <div className="lg:col-span-1 space-y-4">
          <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Contacts</h4>
          <div className="space-y-2">
            {[
              { name: "Khalid Al-Rashid", company: "Tech Corp", status: "Active" },
              { name: "Maria Santos", company: "Design Co", status: "New" },
              { name: "James Chen", company: "Finance Ltd", status: "Active" },
              { name: "Fatima Hassan", company: "Health Plus", status: "Pending" },
            ].map((contact, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-3 bg-background/80 rounded-lg border border-border/50 hover:border-accent/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-semibold">
                    {contact.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{contact.name}</p>
                    <p className="text-xs text-muted-foreground">{contact.company}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    contact.status === 'Active' ? 'bg-green-100 text-green-700' :
                    contact.status === 'New' ? 'bg-blue-100 text-blue-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {contact.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Contact Details */}
        <div className="lg:col-span-2 bg-background/80 rounded-xl p-6 border border-border/50">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xl font-bold">
                K
              </div>
              <div>
                <h3 className="text-xl font-semibold">Khalid Al-Rashid</h3>
                <p className="text-muted-foreground">CEO at Tech Corp</p>
              </div>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              Active Customer
            </span>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-secondary/50 rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">Total Deals</p>
              <p className="text-2xl font-bold">$245,000</p>
            </div>
            <div className="p-4 bg-secondary/50 rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">Open Opportunities</p>
              <p className="text-2xl font-bold">3</p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Recent Activity</h4>
            {[
              { action: "Email sent", detail: "Proposal follow-up", time: "2 hours ago" },
              { action: "Meeting scheduled", detail: "Q4 Review", time: "Yesterday" },
              { action: "Note added", detail: "Budget discussion notes", time: "3 days ago" },
            ].map((activity, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                <div>
                  <p className="text-sm font-medium">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.detail}</p>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function PipelineShowcase() {
  const stages = [
    { name: "Lead", deals: [
      { name: "Enterprise Deal", value: "$50K", company: "Alpha Inc" },
      { name: "SMB Package", value: "$15K", company: "Beta LLC" },
    ]},
    { name: "Qualified", deals: [
      { name: "Annual Contract", value: "$120K", company: "Gamma Corp" },
    ]},
    { name: "Proposal", deals: [
      { name: "Custom Solution", value: "$85K", company: "Delta Ltd" },
      { name: "Platform License", value: "$45K", company: "Epsilon Co" },
    ]},
    { name: "Negotiation", deals: [
      { name: "Multi-year Deal", value: "$200K", company: "Zeta Group" },
    ]},
    { name: "Closed Won", deals: [
      { name: "Implementation", value: "$75K", company: "Eta Systems" },
    ]},
  ]

  return (
    <div className="p-6 lg:p-8">
      <div className="flex gap-4 overflow-x-auto pb-4">
        {stages.map((stage, i) => (
          <motion.div
            key={stage.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex-shrink-0 w-64"
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-sm">{stage.name}</h4>
              <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">
                {stage.deals.length}
              </span>
            </div>
            <div className="space-y-2">
              {stage.deals.map((deal, j) => (
                <div
                  key={j}
                  className="p-4 bg-background/80 rounded-lg border border-border/50 hover:border-accent/50 hover:shadow-premium transition-all cursor-pointer"
                >
                  <h5 className="font-medium text-sm mb-1">{deal.name}</h5>
                  <p className="text-xs text-muted-foreground mb-2">{deal.company}</p>
                  <p className="text-lg font-bold text-accent">{deal.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function AutomationShowcase() {
  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col lg:flex-row items-center gap-6">
        {/* Trigger */}
        <div className="w-full lg:w-auto">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-center">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <p className="font-semibold text-sm">Trigger</p>
            <p className="text-xs text-muted-foreground">New Lead Created</p>
          </div>
        </div>

        <div className="hidden lg:block w-16 h-0.5 bg-border" />

        {/* Conditions */}
        <div className="w-full lg:w-auto">
          <div className="p-4 bg-purple-50 border border-purple-200 rounded-xl text-center">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mx-auto mb-3">
              <GitBranch className="w-6 h-6 text-white" />
            </div>
            <p className="font-semibold text-sm">Condition</p>
            <p className="text-xs text-muted-foreground">Lead Score &gt; 50</p>
          </div>
        </div>

        <div className="hidden lg:block w-16 h-0.5 bg-border" />

        {/* Actions */}
        <div className="flex-1 space-y-3">
          {[
            { label: "Send Welcome Email", icon: "📧" },
            { label: "Assign to Sales Rep", icon: "👤" },
            { label: "Create Follow-up Task", icon: "✅" },
            { label: "Add to Nurture Campaign", icon: "📊" },
          ].map((action, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="p-3 bg-accent/10 border border-accent/30 rounded-lg flex items-center gap-3"
            >
              <span className="text-xl">{action.icon}</span>
              <span className="text-sm font-medium">{action.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

function AnalyticsShowcase() {
  return (
    <div className="p-6 lg:p-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Revenue", value: "$1.2M", change: "+24%", positive: true },
          { label: "Conversion Rate", value: "32%", change: "+8%", positive: true },
          { label: "Avg Deal Size", value: "$42K", change: "+12%", positive: true },
          { label: "Sales Cycle", value: "28 days", change: "-15%", positive: true },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-4 bg-background/80 rounded-xl border border-border/50"
          >
            <p className="text-xs text-muted-foreground mb-2">{stat.label}</p>
            <p className="text-2xl font-bold mb-1">{stat.value}</p>
            <span className={`text-xs font-medium ${stat.positive ? 'text-green-600' : 'text-red-500'}`}>
              {stat.change}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Chart Placeholder */}
      <div className="bg-background/80 rounded-xl p-6 border border-border/50">
        <h4 className="font-semibold text-sm mb-4">Revenue Trend</h4>
        <div className="flex items-end gap-2 h-40">
          {[40, 65, 45, 80, 55, 90, 70, 95, 75, 100, 85, 110].map((height, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${height}%` }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="flex-1 bg-accent/80 rounded-t hover:bg-accent transition-colors cursor-pointer"
            />
          ))}
        </div>
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>Jan</span>
          <span>Dec</span>
        </div>
      </div>
    </div>
  )
}

function TasksShowcase() {
  const tasks = [
    { title: "Follow up with Tech Corp", priority: "High", due: "Today", status: "In Progress" },
    { title: "Prepare Q4 presentation", priority: "Medium", due: "Tomorrow", status: "To Do" },
    { title: "Review contract terms", priority: "High", due: "Today", status: "In Progress" },
    { title: "Schedule demo call", priority: "Low", due: "Next Week", status: "To Do" },
    { title: "Update CRM records", priority: "Medium", due: "Today", status: "Done" },
  ]

  return (
    <div className="p-6 lg:p-8">
      <div className="space-y-3">
        {tasks.map((task, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-4 bg-background/80 rounded-xl border border-border/50 hover:border-accent/50 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-4 h-4 rounded-full border-2 ${
                  task.status === 'Done' ? 'bg-green-500 border-green-500' : 'border-muted-foreground'
                }`} />
                <div>
                  <p className={`font-medium ${task.status === 'Done' ? 'line-through text-muted-foreground' : ''}`}>
                    {task.title}
                  </p>
                  <p className="text-xs text-muted-foreground">Due: {task.due}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-1 rounded-full ${
                  task.priority === 'High' ? 'bg-red-100 text-red-700' :
                  task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {task.priority}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function ReportsShowcase() {
  return (
    <div className="p-6 lg:p-8">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Report Cards */}
        <div className="space-y-4">
          {[
            { name: "Monthly Sales Report", type: "PDF", date: "Generated today" },
            { name: "Pipeline Analysis", type: "XLSX", date: "Generated yesterday" },
            { name: "Team Performance", type: "PDF", date: "Generated this week" },
          ].map((report, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-4 bg-background/80 rounded-xl border border-border/50 hover:border-accent/50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{report.name}</p>
                  <p className="text-xs text-muted-foreground">{report.date}</p>
                </div>
                <span className="text-xs px-2 py-1 bg-secondary rounded font-mono">
                  {report.type}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="bg-background/80 rounded-xl p-6 border border-border/50">
          <h4 className="font-semibold text-sm mb-4">Quick Metrics</h4>
          <div className="space-y-4">
            {[
              { label: "Reports Generated", value: "156", period: "This month" },
              { label: "Scheduled Reports", value: "12", period: "Active" },
              { label: "Team Members", value: "8", period: "With access" },
            ].map((metric, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">{metric.label}</p>
                  <p className="text-xs text-muted-foreground">{metric.period}</p>
                </div>
                <p className="text-2xl font-bold text-accent">{metric.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

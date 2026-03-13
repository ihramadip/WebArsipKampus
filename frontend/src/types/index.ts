export interface KPI {
  label: string;
  value: string | number;
  trend?: string;
  trendType?: 'pos' | 'neg';
  isPrimary?: boolean;
}

export interface TeamMember {
  name: string;
  task: string;
  status: 'Selesai' | 'Proses' | 'Pending';
  avatar: string;
  color: string;
}

export interface ActiveTask {
  icon: string;
  name: string;
  date: string;
  bgColor: string;
}

export interface ChartData {
  day: string;
  inbound: number;
  outbound: number;
  peak?: string;
}

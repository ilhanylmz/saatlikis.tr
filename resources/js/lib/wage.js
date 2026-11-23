const trFormat = (n) => Number(n || 0).toLocaleString('tr-TR');

const PERIOD_LABELS = {
    hourly: { label: 'Saatlik Ücret', unit: '/saat', short: 'sa' },
    daily: { label: 'Günlük Ücret', unit: '/gün', short: 'gün' },
    weekly: { label: 'Haftalık Ücret', unit: '/hafta', short: 'hafta' },
    monthly: { label: 'Aylık Ücret', unit: '/ay', short: 'ay' },
};

export const getRatePeriod = (job) => job?.rate_period || 'hourly';

export const getRateLabel = (job) => {
    if (job?.rate_label) return job.rate_label;
    return PERIOD_LABELS[getRatePeriod(job)]?.label || 'Ücret';
};

export const getRateUnit = (job) => {
    if (job?.rate_unit) return job.rate_unit;
    return PERIOD_LABELS[getRatePeriod(job)]?.unit || '/saat';
};

export const getDisplayRate = (job) => {
    if (job?.display_rate > 0) return job.display_rate;
    if (getRatePeriod(job) === 'hourly') return job?.hourly_rate || job?.hourly_wage || 0;
    return job?.period_rate || job?.hourly_rate || job?.hourly_wage || 0;
};

export const formatRate = (job) => {
    const amount = getDisplayRate(job);
    if (!amount) return '—';
    return `₺${trFormat(amount)}${getRateUnit(job)}`;
};

export const getEffectiveHourly = (job) => {
    if (job?.effective_hourly_rate > 0) return job.effective_hourly_rate;
    return job?.hourly_wage || job?.hourly_rate || 0;
};

export const formatEffectiveHourly = (job) => {
    const amount = getEffectiveHourly(job);
    if (!amount) return '—';
    return `₺${trFormat(amount)}/saat`;
};

const parseTime = (t) => {
    if (!t) return null;
    const [h, m = 0] = t.split(':').map(Number);
    return Number.isFinite(h) ? h * 60 + (m || 0) : null;
};

export const getShiftHours = (job) => {
    if (job?.shift_hours > 0) return job.shift_hours;
    const s = parseTime(job?.start_time);
    const e = parseTime(job?.end_time);
    if (s == null || e == null) return 0;
    let diff = e - s;
    if (diff <= 0) diff += 24 * 60;
    diff -= Math.max(0, job?.break_duration || 0);
    if (diff <= 0) return 0;
    return Math.round((diff / 60) * 10) / 10;
};

export const formatShiftHours = (job) => {
    const h = getShiftHours(job);
    if (!h) return null;
    return Number.isInteger(h) ? `${h}sa` : `${h.toFixed(1)}sa`;
};

export const getTotalEarning = (job) => {
    if (job?.total_earning > 0) return job.total_earning;
    const period = getRatePeriod(job);
    if (period === 'hourly') {
        const hours = getShiftHours(job);
        const hourly = job?.hourly_rate || job?.hourly_wage || 0;
        return hours > 0 ? Math.round(hourly * hours) : hourly;
    }
    return job?.period_rate || 0;
};

export const formatTotalEarning = (job) => {
    const amount = getTotalEarning(job);
    if (!amount) return '—';
    return `₺${trFormat(amount)}`;
};

const PERIOD_BADGE = {
    hourly: 'Saatlik',
    daily: 'Günlük',
    weekly: 'Haftalık',
    monthly: 'Aylık',
};

export const getPeriodBadge = (job) => PERIOD_BADGE[getRatePeriod(job)] || 'Saatlik';

export const getEarningLabel = (job) => {
    const period = getRatePeriod(job);
    if (period === 'hourly') return 'Vardiya Kazancı';
    if (period === 'daily') return 'Günlük Kazanç';
    if (period === 'weekly') return 'Haftalık Kazanç';
    if (period === 'monthly') return 'Aylık Kazanç';
    return 'Toplam Kazanç';
};

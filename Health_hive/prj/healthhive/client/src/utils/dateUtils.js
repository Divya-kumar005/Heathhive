export const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
};

export const getEndDate = (startDateString, durationDays) => {
    const date = new Date(startDateString);
    date.setDate(date.getDate() + durationDays);
    return date;
};

// For setting a default value in date inputs
export const getTodayString = () => {
    return new Date().toISOString().split('T')[0];
}
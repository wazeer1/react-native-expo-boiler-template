// Currency formatting
export const formatIndianRupee = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(amount);
};

// Marketplace discount logic
export const calculateDiscountPercentage = (original: number, current: number): string => {
  if (original <= 0 || current >= original) return '0%';
  const discount = ((original - current) / original) * 100;
  return `${Math.round(discount)}%`;
};

// Distance calculation using Haversine formula
export const getDistanceInKm = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1); 
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  const d = R * c; // Distance in km
  return Number(d.toFixed(2));
};

const deg2rad = (deg: number): number => {
  return deg * (Math.PI/180);
};

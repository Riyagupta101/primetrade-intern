// Utility functions can be added here
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const isDateValid = (dateString) => {
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date);
};
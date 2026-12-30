const PROPERTY_TYPES = ['room', 'flat', 'pg'];
const SHARING_TYPES = ['single', 'double', 'triple', 'entire'];
const GENDER_PREFS = ['any', 'male', 'female'];
const FURNISHING_TYPES = ['unfurnished', 'semi_furnished', 'furnished'];
const FOOD_OPTIONS = ['none', 'optional', 'included'];
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function cleanText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function validateListing(body = {}) {
  const errors = [];

  const title = cleanText(body.title);
  const description = cleanText(body.description);
  const propertyType = cleanText(body.propertyType).toLowerCase();
  const sharingType = cleanText(body.sharingType).toLowerCase();
  const genderPreference = cleanText(body.genderPreference || 'any').toLowerCase();
  const furnishing = cleanText(body.furnishing).toLowerCase();
  const foodAvailable = cleanText(body.foodAvailable || 'none').toLowerCase();
  const city = cleanText(body.city);
  const locality = cleanText(body.locality);
  const address = cleanText(body.address);
  const availableFrom = cleanText(body.availableFrom);
  const rent = Number(body.rent);
  const deposit = body.deposit === '' || body.deposit === undefined ? 0 : Number(body.deposit);
  const isAvailable = body.isAvailable === undefined ? true : Boolean(body.isAvailable);

  const amenityIds = Array.isArray(body.amenityIds)
    ? [...new Set(body.amenityIds.map(Number).filter((id) => Number.isInteger(id) && id > 0))]
    : [];

  if (title.length < 5 || title.length > 150) {
    errors.push('Title must be between 5 and 150 characters.');
  }
  if (description.length < 10) {
    errors.push('Description must be at least 10 characters.');
  }
  if (!PROPERTY_TYPES.includes(propertyType)) {
    errors.push('Property type must be room, flat, or pg.');
  }
  if (!SHARING_TYPES.includes(sharingType)) {
    errors.push('Sharing type must be single, double, triple, or entire.');
  }
  if (!GENDER_PREFS.includes(genderPreference)) {
    errors.push('Gender preference must be any, male, or female.');
  }
  if (!FURNISHING_TYPES.includes(furnishing)) {
    errors.push('Furnishing must be unfurnished, semi_furnished, or furnished.');
  }
  if (!FOOD_OPTIONS.includes(foodAvailable)) {
    errors.push('Food availability must be none, optional, or included.');
  }
  if (!Number.isInteger(rent) || rent < 500 || rent > 500000) {
    errors.push('Rent must be a whole number between ₹500 and ₹5,00,000.');
  }
  if (!Number.isInteger(deposit) || deposit < 0 || deposit > 2000000) {
    errors.push('Deposit must be a whole number between ₹0 and ₹20,00,000.');
  }
  if (city.length < 2 || city.length > 80) {
    errors.push('City is required (2–80 characters).');
  }
  if (locality.length < 2 || locality.length > 120) {
    errors.push('Locality is required (2–120 characters).');
  }
  if (address.length < 5 || address.length > 255) {
    errors.push('Address is required (5–255 characters).');
  }
  if (!DATE_REGEX.test(availableFrom)) {
    errors.push('Available from date must use YYYY-MM-DD format.');
  }

  return {
    errors,
    data: {
      title,
      description,
      propertyType,
      sharingType,
      genderPreference,
      furnishing,
      foodAvailable,
      rent,
      deposit,
      city,
      locality,
      address,
      availableFrom,
      isAvailable,
      amenityIds,
    },
  };
}

module.exports = {
  validateListing,
};

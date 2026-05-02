const generateTrackingId = () => {
  const timestamp = Date.now().toString(36);
  const randomString = Math.random().toString(36).substring(2, 8);
  return `TRACK-${timestamp}${randomString}`.toUpperCase();
};

export { generateTrackingId as default };

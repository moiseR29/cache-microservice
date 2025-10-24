/* eslint-disable no-undef */
/* eslint-disable @typescript-eslint/no-var-requires */
require('dotenv').config();

module.exports = {
  env: process.env.NODE_ENV,
  redis: {
    url: process.env.REDIS_URL,
  },
};

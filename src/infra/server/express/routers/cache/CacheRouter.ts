import { Router } from 'express';
import { SaveCacheEndpoint } from './SaveCacheEndpoint';
import { GetCacheEndpoint } from './GetCacheEndpoint';
import { DeleteCacheEndpoint } from './DeleteCacheEndpoint';
import {
  validateGetCacheParam,
  validateSaveCacheBody,
  validateDeleteCacheBody,
} from '../../middlewares';

const router = Router();

router.post('/cache', validateSaveCacheBody, SaveCacheEndpoint);
router.get('/cache/:key', validateGetCacheParam, GetCacheEndpoint);
router.delete('/cache', validateDeleteCacheBody, DeleteCacheEndpoint);

export const CacheRouter = router;

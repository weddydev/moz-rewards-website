/** Fills an empty CMS on your own computer. A new server does this by itself.   npm run cms:seed   (add PUBLISH=1 to publish the articles) */
import config from '@payload-config';
import { getPayload } from 'payload';
import { fill } from './fill';

const cms = await getPayload({ config }), publish = process.env.PUBLISH === '1';
await fill(cms, publish);
cms.logger.info(`Ready: the articles are ${publish ? 'published' : 'drafts'}`);
process.exit(0);

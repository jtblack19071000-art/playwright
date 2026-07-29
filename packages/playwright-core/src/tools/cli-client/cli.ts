/**
 * Copyright (c) Microsoft Corporation.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { program } from './program';
import { startupTrace } from './startupTrace';

startupTrace('cli-client.process.start', { argv: process.argv.slice(2) });
process.on('exit', exitCode => startupTrace('cli-client.process.exit', { exitCode }));

program().then(() => {
  startupTrace('cli-client.command.ack');
}).catch(e => {
  startupTrace('cli-client.command.error', { error: e.message });
  /* eslint-disable no-console */
  console.error(e.message);
  /* eslint-disable no-restricted-properties */
  process.exit(1);
});

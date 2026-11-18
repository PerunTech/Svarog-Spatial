import proj4 from 'proj4';
import { version, description } from '../package.json';
// Import all assets
import './assets';
// Import all publishable modules.
import { registry as assets } from './assets'
import * as config from './config';
import * as core from './core';
import * as data from './data';
import * as tools from './tools';
import * as ui from './ui';

// Assemble plugin.
export const spatial = core.util.assemble(
    { // Set instance properties.
        // The global's name, not the npm package's (svarog-spatial).
        name: 'spatial',
        version,
        description,
        init: ui.init
    },
    { // Set prototype properties.
        assets,
        config,
        core,
        data,
        tools,
        ui,
        proj4,
    }
);
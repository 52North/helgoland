import { Injectable } from '@angular/core';
import { ColorService, DatasetOptions, DatasetService, LocalStorage } from '@helgoland/core';

import { hasInternalId, loadPersistedArray, loadPersistedIds } from './../../persisted-dataset-state';

const TRAJECTORY_IDS_PARAM = 'trajectory-ids';
const TRAJECTORY_OPTIONS_PARAM = 'trajectory-options';

@Injectable()
export class TrajectoriesService extends DatasetService<DatasetOptions> {

    constructor(
        protected localStorage: LocalStorage,
        private color: ColorService
    ) {
        super();
        this.loadState();
    }

    protected createStyles(internalId: string): DatasetOptions {
        return new DatasetOptions(internalId, this.color.getColor());
    }

    protected saveState() {
        this.localStorage.save(TRAJECTORY_IDS_PARAM, this.datasetIds);
        this.localStorage.save(TRAJECTORY_OPTIONS_PARAM, Array.from(this.datasetOptions.values()));
    }

    protected loadState() {
        this.datasetIds = loadPersistedIds(this.localStorage, TRAJECTORY_IDS_PARAM);
        loadPersistedArray<DatasetOptions>(this.localStorage, TRAJECTORY_OPTIONS_PARAM)
            .filter(hasInternalId)
            .forEach(e => this.datasetOptions.set(e.internalId, e));
    }
}

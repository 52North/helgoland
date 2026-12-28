import { Injectable } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DefinedTimespan, DefinedTimespanService, Timespan } from '@helgoland/core';
import { PermalinkService } from '@helgoland/permalink';

import { TimeseriesService } from '../services/timeseries.service';

const PARAM_IDS = 'ids';
const ID_SEPERATOR = '!!';
const PARAM_TIME = 'time';
const TIME_SEPERATOR = '|';
const PARAM_DEFINED_TIME = 'defined_time';

@Injectable()
export class TimeseriesDiagramPermalink extends PermalinkService<void> {

    constructor(
        private activatedRoute: ActivatedRoute,
        private timeseriesSrvc: TimeseriesService,
        private definedTimeintervalSrvc: DefinedTimespanService
    ) {
        super();
    }

    public generatePermalink(): string {
        let paramUrl = '';
        if (this.timeseriesSrvc.hasDatasets()) {
            const id = this.timeseriesSrvc.datasetIds.join(ID_SEPERATOR);
            paramUrl = this.createBaseUrl() + '?' + PARAM_IDS + '=' + encodeURIComponent(id);
            if (this.timeseriesSrvc.timespan) {
                paramUrl = paramUrl + '&' + PARAM_TIME + '=' + encodeURIComponent(this.timeseriesSrvc.timespan.from
                    + TIME_SEPERATOR + this.timeseriesSrvc.timespan.to);
            }
        }
        return paramUrl;
    }

    public validatePeramlink(): void {
        this.activatedRoute.queryParams.subscribe(params => {
            if (params[PARAM_IDS]) {
                this.timeseriesSrvc.removeAllDatasets();
                const ids = (params[PARAM_IDS] as string).split(ID_SEPERATOR);
                ids.forEach(id => {
                    this.timeseriesSrvc.addDataset(id);
                });
            }
            if (params[PARAM_TIME]) {
                const time = (params[PARAM_TIME] as string).split(TIME_SEPERATOR);
                if (time.length === 2 && time[0].trim() !== '' && time[1].trim() !== '') {
                    const start = Number(time[0]);
                    const end = Number(time[1]);
                    // Only apply a well-formed, increasing timespan. An invalid
                    // value (e.g. from a truncated or hand-edited permalink) must
                    // not replace the current timespan, because setTimespan()
                    // persists it and a NaN timespan would be stored as
                    // {"from":null,"to":null} and reloaded on every start.
                    if (isFinite(start) && isFinite(end) && start < end) {
                        this.timeseriesSrvc.setTimespan(new Timespan(start, end));
                    }
                }
            } else if (params[PARAM_DEFINED_TIME]) {
                const definedTime = params[PARAM_DEFINED_TIME] as DefinedTimespan;
                const timespan = this.definedTimeintervalSrvc.getInterval(definedTime);
                if (timespan) { this.timeseriesSrvc.setTimespan(timespan); }
            }
        });
    }
}

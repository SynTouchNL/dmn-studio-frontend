import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import { HttpService } from '../../../services/http-service/http-service';
import {Title} from '@angular/platform-browser';
import {BreadcrumbsPartial} from '../../../partials/breadcrumbs-partial/breadcrumbs-partial';
import {KeycloakService} from '../../../services/keycloak-service/keycloak-service';
import {ROUTE_ROLES} from '../../../../auth';

@Component({
  selector: 'app-unittest-detail-view',
    imports: [
        RouterLink,
        BreadcrumbsPartial
    ],
  templateUrl: './unittest-detail-view.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './unittest-detail-view.css'
})

export class UnittestDetailView implements OnInit {
    data: any = {};
    dmnData: any = {};
    dmnVars: any = {};
    filtered_dmnVars: any = {};

    dmnId: number = 0;
    dmnVersion: number = 0;
    breadcrumb: { label: string, url: string, current: boolean }[] = [];

    private keycloakService = inject(KeycloakService);

    canCreateTest(): boolean {
        return this.keycloakService.hasAnyRole(ROUTE_ROLES.TEST_CREATE);
    }

    constructor(
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private titleService: Title
    ) {
        const navState = this.router.currentNavigation()?.extras?.state as any | undefined;
        this.data = navState.data ?? this.data;
        this.dmnData = navState.dmnData ?? this.dmnData;
        this.dmnVars = navState.dmnVars ?? this.dmnVars;
    }

    ngOnInit(){
        this.dmnId = Number(this.activatedRoute.snapshot.paramMap.get('id'));
        this.dmnVersion = Number(this.activatedRoute.snapshot.paramMap.get('version'));
        this.titleService.setTitle("DMNStudio - Test details - " + (this.dmnData.name || ''));
        this.breadcrumb = [
            { label: 'DMN overzicht', url:'/dmns', current: false },
            { label: 'DMN details', url:'/dmns/' + this.dmnId + '/' + this.dmnVersion, current: false },
            { label: this.dmnData?.name + ' details', url:'/dmns/' + this.dmnId + '/' + this.dmnVersion + '/test/view', current: true }
        ]

        this.filtered_dmnVars = this.dmnVars.filter(
            (variable: any) => variable.id === this.data.decisionName
        )
    }
}

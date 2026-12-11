import {Component, EventEmitter, OnInit, ChangeDetectionStrategy} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { HttpService } from '../../../services/http-service/http-service';
import { AlertService } from '../../../services/alert-service/alert-service';
import { DMNDomainInterface } from '../../../interfaces/domain-interface';
import { Title } from '@angular/platform-browser';
import { DocumentService } from '../../../services/document-service/document-service';
import { TypeaheadUsersPartial } from '../../../partials/typeahead-partial/typeahead-users-partial';
import {KeycloakService} from '../../../services/keycloak-service/keycloak-service';
import { KeycloakProfile } from 'keycloak-js';

@Component({
    selector: 'app-dmn-create-view',
    imports: [RouterLink, FormsModule, TypeaheadUsersPartial],
    templateUrl: './dmn-create-view.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './dmn-create-view.css'
})

export class DmnCreateView implements OnInit {
    dmnName: string = '';
    dmnDomain: string = '';
    dmnOwner: string = '';
    domains: DMNDomainInterface[] = [];
    dmnFileContent: string = '';
    currentUser?: Partial<KeycloakProfile>;

    constructor(
        private dmnService: HttpService,
        private alertService: AlertService,
        private router: Router,
        private titleService: Title,
        private documentService: DocumentService,
        private keycloakService: KeycloakService
    ) { }

    async ngOnInit(){
        this.dmnService.getDomains().subscribe(
            data => {
                this.domains = Array.isArray(data) ? data : [data];
            }
        );
        this.titleService.setTitle("DMNStudio - Nieuwe DMN aanmaken ");
        this.currentUser = await this.keycloakService.getUserProfile();
        this.dmnOwner = this.currentUser.username ?? '';
    }

    submitForm(event: Event) {
        let new_xml = '';
        if (!this.dmnName || !this.dmnDomain || !this.dmnOwner) {
            this.alertService.error('Formulier onvolledig', 'Vul alle verplichte velden in om een nieuwe DMN aan te maken.');
            return;
        }
        if (this.dmnFileContent) {
            new_xml = this.dmnFileContent;
        } else {
            new_xml = this.documentService.generateNewDiagram(this.dmnName);
        }

        event.preventDefault();
        const encoder = new TextEncoder();
        const xmlBytes = encoder.encode(new_xml);
        let binary = '';
        const chunkSize = 0x8000;
        for (let i = 0; i < xmlBytes.length; i += chunkSize) {
            binary += String.fromCharCode(...xmlBytes.subarray(i, i + chunkSize));
        }
        const xmlBase64 = btoa(binary);

        const payload = {
            name: this.dmnName,
            owner: this.dmnOwner,
            domainId: +this.dmnDomain,
            fileBlob: xmlBase64
        };

        this.dmnService.createDMN(payload).subscribe(
            response => {
                this.alertService.success('Nieuwe DMN aangemaakt', response.name);
                this.router.navigate(['/dmns']);
            }
        );
    }

    onUserPicked(user: KeycloakProfile) {
        if (user.username){
            this.dmnOwner = user.username;
            return;
        } else {
            this.alertService.error('Gebruiker niet gevonden', 'Selecteer een geldige gebruiker als eigenaar.');
            return;
        }
    }

    onFileChange(event: Event) {
        const input = event.target as HTMLInputElement;
        if (input.files && input.files.length) {
            const file = input.files[0];
            const reader = new FileReader();
            reader.onload = () => {
                this.dmnFileContent = reader.result as string;
            };
            reader.readAsText(file);
        }
    }
}

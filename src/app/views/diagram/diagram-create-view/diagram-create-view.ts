import { ChangeDetectorRef, Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import {FormBuilder, FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import { HttpService } from '../../../services/http-service/http-service';
import { AlertService } from '../../../services/alert-service/alert-service';
import { ActivatedRoute, Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import {DocumentService} from '../../../services/document-service/document-service';

@Component({
  selector: 'app-diagram-create-view',
    imports: [
        FormsModule,
        ReactiveFormsModule
    ],
  templateUrl: './diagram-create-view.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './diagram-create-view.css'
})

export class DiagramCreateView implements OnInit{
    private activatedRoute = inject(ActivatedRoute);
    new_xml = "";
    creator = 'Mark Akkermans'; // TODO: ref
    dmnId: number = 0;
    reuseDmn: number = 0;
    dmnVersion: number = 0;
    importDMN: string = "";
    myForm: any;
    dmnData: any = [];

    constructor(
        private dmnService: HttpService,
        private alertService: AlertService,
        private router: Router,
        private titleService: Title,
        private formBuilder: FormBuilder,
        private documentService: DocumentService
    ) {
        const navigation = this.router.currentNavigation();
        this.dmnData = navigation?.extras.state?.['dmn'];
        this.dmnVersion = navigation?.extras.state?.['version'];
    }

    ngOnInit() {
        this.dmnId = Number(this.activatedRoute.snapshot.paramMap.get('id'));
        this.titleService.setTitle("DMNStudio - Nieuwe versie aanmaken");
        this.myForm = this.formBuilder.group({
            input_key: new FormControl(null),
        });
    }

    createNewVersion() {
        const encoder = new TextEncoder();
        let xmlBase64: string = '';

        if(this.reuseDmn === 0) {
            this.alertService.error('Geen optie geselecteerd', 'Selecteer een optie om een nieuwe versie aan te maken.');
            return;
        }

        if (this.reuseDmn === 3 && this.importDMN.trim() === '') {
            this.alertService.error('Geen bestand geselecteerd', 'Selecteer een geldig DMN bestand.');
            return;
        }

        if (this.reuseDmn === 2) { // new XML
            const xmlBytes = encoder.encode(this.documentService.generateNewDiagram(this.dmnData.name));
            xmlBase64 = btoa(String.fromCharCode(...xmlBytes));
        } else if (this.reuseDmn === 3) { // import XML
            const xmlBytes = encoder.encode(this.importDMN);
            xmlBase64 = btoa(String.fromCharCode(...xmlBytes));
        } else { // reuse existing
            this.dmnService.getDMNFile(this.dmnId, this.dmnVersion).subscribe({
                next: data => {
                    this.prepareVersion(data.fileBlob);
                },
                error: () => {
                    this.alertService.error('Geen nieuwe versie mogelijk', 'Het huidige diagram kon niet worden opgehaald.');
                }
            });
            return;
        }
        this.prepareVersion(xmlBase64);
    }

    prepareVersion(xmlBase64: string){
        if (!xmlBase64) {
            this.alertService.error('Geen nieuwe versie mogelijk', 'Het diagram is leeg.');
            return;
        }

        const newVersion = {
            dmnId: this.dmnId,
            fileBlob: xmlBase64,
            createdBy: this.creator
        };

        this.dmnService.createDMNVersion(newVersion).subscribe({
            next: response => {
                this.alertService.success('Nieuwe versie aangemaakt', "");
                this.router.navigate(['/dmns/', this.dmnId, this.dmnVersion+1]);
            },
            error: error => {
                if(error.status === 409){
                    this.alertService.error('Geen nieuwe versie mogelijk', 'Er is al een nieuwe versie in concept.');
                } else {
                    this.alertService.error('Geen nieuwe versie mogelijk', '');
                }
            }
        });
    }

    onFileChange(event: Event) {
        const input = event.target as HTMLInputElement;
        if (input.files && input.files.length) {
            const file = input.files[0];
            const reader = new FileReader();
            reader.onload = () => {
                this.importDMN = reader.result as string;
            };
            reader.readAsText(file);
        }
    }
}

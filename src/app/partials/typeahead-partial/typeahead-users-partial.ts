import {Component, EventEmitter, Input, Output, ChangeDetectionStrategy} from '@angular/core';
import { NgbTypeaheadModule } from '@ng-bootstrap/ng-bootstrap';
import { Observable, OperatorFunction, of } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { FormsModule } from '@angular/forms';
import {UserInterface} from '../../interfaces/user-interface';
import { HttpService } from '../../services/http-service/http-service';

@Component({
    selector: 'app-typeahead-users-partial',
    imports: [
        FormsModule,
        NgbTypeaheadModule
    ],
    templateUrl: './typeahead-users-partial.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './typeahead-users-partial.css'
})

export class TypeaheadUsersPartial {
    @Input() title = '';

    @Input() set initialUser(value: Partial<UserInterface> | undefined) {
        if (value && !this.userSelected) {
            this.model = value;
        }
    }

    @Output() selected = new EventEmitter<UserInterface>();
    model: any = '';
    private userSelected = false;

    constructor(private httpService: HttpService) {}

    formatter = (user: any) => user ? `${user.firstName} ${user.lastName}` : '';

    search: OperatorFunction<string, readonly any[]> = (text$: Observable<string>) =>
    text$.pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap(term =>
            term.length < 2
                ? of<readonly UserInterface[]>([])
                : this.httpService.getUsersByString(term).pipe(catchError(() => of<readonly UserInterface[]>([])))
        )
    );

    onUserSelected(event: any) {
        this.userSelected = true;
        this.selected.emit(event.item as UserInterface);
    }

}

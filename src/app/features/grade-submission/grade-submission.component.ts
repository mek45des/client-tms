import { Component , inject} from '@angular/core';
import { Subject } from 'rxjs';
import { GradeService } from '../../services/grade.service';
import { FormBuilder, Validators,ReactiveFormsModule,FormControl} from '@angular/forms';
import { GradePayload } from '../../models/grade.model';
import { exhaustMap} from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {MatCardModule} from '@angular/material/card';
//import {MatSpinnerModule} from '@angular/material/spinner';
import { CommonModule } from '@angular/common';
//import {} from '@angular/material/card';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatError} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
@Component({
  selector: 'app-grade-submission',
  imports: [MatCardModule,CommonModule,MatProgressSpinnerModule,MatFormFieldModule,MatError,MatInputModule,ReactiveFormsModule],
  standalone:true,
  templateUrl: './grade-submission.component.html',
  styleUrl: './grade-submission.component.scss',
})
export class GradeSubmissionComponent {
  private api = inject(GradeService);
  private fb = inject(FormBuilder);
  // Reactive Form definition with initial model values and validators
  gradeForm = this.fb.group({
    studentId: [101, [Validators.required, Validators.min(1)]],
    courseId: [302, [Validators.required, Validators.min(1)]],
    score: [88, [Validators.required, Validators.min(0),
    Validators.max(100)]]
  });
  isSubmitting = false;
  submissionStatus = '';
  // A Subject is a manual event stream — template clicks push payloadsinto it
  private submitClick$ = new Subject<GradePayload>();
  constructor() {
    this.submitClick$

      .pipe(
        // exhaustMap: while the inner HTTP observable is active,
        // ALL new emissions from submitClick$ are silently dropped.
        // Dawit can click 50 times — only ONE POST request fires.
        exhaustMap(payload => {
          this.isSubmitting = true;
          this.submissionStatus = 'Submitting grade to server...';
          return this.api.postGrade(payload);
        }),
        // takeUntilDestroyed: automatically unsubscribes when Angular
        // destroys this component, preventing memory leaks.
        // Placed inside constructor to inherit the active injection context.
        takeUntilDestroyed()
      )
      .subscribe({
        next: result => {
          this.isSubmitting = false;
          this.submissionStatus = `Grade saved successfully! Record ID:${result.id}`;
        },
        error: err => {
          this.isSubmitting = false;
          this.submissionStatus = `Submission failed: ${err.message ||
            'Server error'}`;
        }
      });
  }
  // The template form submit handler pushes valid values into the protected stream
  onSubmit() {
    if (this.gradeForm.valid) {
      const rawValue = this.gradeForm.getRawValue();
      this.submitClick$.next({
        studentId: Number(rawValue.studentId),
        courseId: Number(rawValue.courseId),
        score: Number(rawValue.score)
      });
    }
  }
}

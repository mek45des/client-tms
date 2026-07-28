import { Component , signal, computed} from '@angular/core';
import { CourseCard } from "../../ui/course-card/course-card";
import {Course} from '../../../../../model/course.model';
@Component({
  selector: 'app-student-dashboard',
  standalone:true,
  imports:[CourseCard],
  templateUrl: './student-dashboard.component.html',
  styleUrl: './student-dashboard.component.scss',
})
export class StudentDashboardComponent {
  studentName = signal("Liya Kebede");
earnedCredits = signal(45);
graduationStatus = computed(() =>
this.earnedCredits() >= 120 ? "Eligible for Graduation" : "In Progress",
);
registerForClass() {
this.earnedCredits.update((c) => c + 3);
}
}

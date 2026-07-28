import { Component, input, output } from '@angular/core';
import {Course} from '../../../../../model/course.model';
@Component({
  selector: 'tms-course-card',
  imports: [],
  standalone:true,
  templateUrl: './course-card.html',
  styleUrl: './course-card.scss',
})
export class CourseCard {
course = input.required<Course>();
enrollClicked = output<Course>();
}

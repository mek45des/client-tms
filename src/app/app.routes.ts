import { Routes } from '@angular/router';
import { roleGuard } from './guards/role-guard';
import { Admincourse } from './Admin/admincourse/admincourse';

export const routes: Routes = [
    {
        path: "dashboard",
        loadComponent: () =>
            import("./features/student-dashboard/student-dashboard.component").then(
                (m) => m.StudentDashboardComponent,
            ),
            canActivate: [roleGuard('Admin')]
    },
   
    {
        path: 'courses/:id',
        loadComponent: () => import('./features/course-detail/course-detail')
            .then(m => m.CourseDetail)
    },
    {
        path: 'enroll',
        loadComponent: () => import('./features/enrollment-form/enrollment-form')
            .then(m => m.EnrollmentForm)
    },
    {
        path: 'dashboard-inst',
        loadComponent: () =>
            import('./features/instructor-dashboard/instructor-dashboard')
                .then(m => m.InstructorDashboard)
    },
    // ... your existing routes (enrollment-list, etc.)
    {
        path: 'enrollment',
        loadComponent: () => import('./features/enrollment-list/enrollment-list')
            .then(m => m.EnrollmentList)
    },
    
    {
        path: 'grade-submission',
        loadComponent: () =>
            import('./features/grade-submission/grade-submission.component')
                .then(m => m.GradeSubmissionComponent)
    },
    {
         
        path: 'login',
        loadComponent: () =>
            import('./login/login')
                .then(m => m.Login)
    
    },
     { path: "", redirectTo: "login", pathMatch: "full" },
    {

path: 'admin/courses',
component: Admincourse,

    },
    {
         
        path: 'register',
        loadComponent: () =>
            import('./register/register')
                .then(m => m.Register)
    
    },
];

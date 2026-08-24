export interface EnrollmentStatusEvent {
id: number;
status: 'Pending' | 'Approved' | 'Rejected';
}
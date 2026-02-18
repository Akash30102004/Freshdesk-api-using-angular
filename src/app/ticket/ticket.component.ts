import { Component, OnInit } from '@angular/core';
import { FreshdeskService } from '../service.service';


@Component({
  selector: 'app-ticket',
  templateUrl: './ticket.component.html',
  styleUrls: ['./ticket.component.css']
})

export class TicketComponent implements OnInit {

  email = '';
  subject = '';
  description = '';
  tickets: any[] = [];

  isEditMode = false;
  editTicketId: number | null = null;
  status = 2;


  constructor(private freshdesk: FreshdeskService) {}

  ngOnInit() {
    this.loadTickets();
  }
  loadTickets() {
    this.freshdesk.getTickets().subscribe({
      next: (data: any) => this.tickets = data,
      error: (err: any) => console.error(err)
    });
  }
  createTicket() {
    const ticketData = {
      email: this.email,
      subject: this.subject,
      description: this.description,
      priority: 1,
      status: 2
    };

    this.freshdesk.createTicket(ticketData).subscribe({
      next: () => {
        alert('Ticket created successfully');
        this.email = '';
        this.subject = '';
        this.description = '';
        this.loadTickets();
      },
      error: (err: any) => console.error(err)
    });
  }

  updateTicket(ticketId: number) {
    const updateData = {
      status: 3 
    };
    
    this.freshdesk.updateTicket(ticketId, updateData).subscribe({
      next: () => {
        alert('Ticket updated successfully');
        this.loadTickets();
      },
      error: (err: any) => console.error(err)
    });
  }
  deleteTicket(ticketId: number) {
    this.freshdesk.deleteTicket(ticketId).subscribe({
      next: () => {
        alert('Ticket deleted successfully');
        this.loadTickets();
      },
      error: (err: any) => console.error(err)
    });
  }

  startEdit(ticket: any) {
    this.isEditMode = true;
    this.editTicketId = ticket.id;

    this.subject = ticket.subject;
    this.status = ticket.status;
  }


  saveUpdatedTicket() {
    if (!this.editTicketId) return;

    const updateData = {
      subject: this.subject,  // must not be empty
      status: Number(this.status) // must be number
    };

    console.log("Sending:", updateData); // DEBUG

    this.freshdesk.updateTicket(this.editTicketId, updateData)
      .subscribe({
        next: (res) => {
          console.log(res);
          alert('Ticket updated successfully');
          this.isEditMode = false;
          this.loadTickets();
        },
        error: (err) => {
          console.log("ERROR FULL:", err);
        }
      });
  }


}
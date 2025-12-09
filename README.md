GarageManager – Client Application

This Angular project serves as the frontend for the Garage Manager system.
It communicates with the .NET backend to display garages retrieved from the government API and garages stored in the database, and allows the user to add new garages.

Development Server

Run:

ng serve


Then navigate to:

http://localhost:4200/


The application will automatically reload when source files are modified.

Features

Displays garages retrieved from the government API

Shows garages saved in the local database

Multi-select dropdown for choosing garages

Button to add selected garages

Validation that prevents duplicate entries

Loading indicators for asynchronous actions

Project Structure

app/pages/garages – main page displaying the tables and select box

app/services/garages.service.ts – handles API communication

app/module/garage.model.ts – data model interface

Build

Run:

ng build


The build output will be stored in the dist/ directory.

Running Unit Tests

Run:

ng test


This executes unit tests via Karma.

Further Help

For Angular CLI documentation, run:

ng help


or visit the Angular CLI reference page:
https://angular.io/cli
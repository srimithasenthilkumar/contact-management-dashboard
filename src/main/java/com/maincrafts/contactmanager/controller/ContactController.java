package com.maincrafts.contactmanager.controller;

import com.maincrafts.contactmanager.model.Contact;
import com.maincrafts.contactmanager.repository.ContactRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/contacts")
public class ContactController {
    private final ContactRepository contactRepository;

    public ContactController(ContactRepository contactRepository) {
        this.contactRepository = contactRepository;
    }

    // Admin dashboard: return every saved contact as JSON.
    @GetMapping
    public List<Contact> getAllContacts() {
        return contactRepository.findAllByOrderBySubmittedAtDesc();
    }

    // Contact form: validate and save a new submission.
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Contact createContact(@Valid @RequestBody Contact contact) {
        contact.setId(null);
        contact.setSubmittedAt(null);
        return contactRepository.save(contact);
    }

    // Optional endpoint to remove a contact from the dashboard.
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteContact(@PathVariable Long id) {
        if (!contactRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Contact not found");
        }
        contactRepository.deleteById(id);
    }
}

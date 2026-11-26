#ifndef EVENTMANAGER_H
#define EVENTMANAGER_H

#include "Event.h"

struct ENode {
    Event* e;
    ENode* next;
    ENode(Event* ev) : e(ev), next(nullptr) {}
};

class EventManager {
public:
    ENode* head;
    EventManager() : head(nullptr) {}

    void addEvent(Event* e) {
        ENode* n = new ENode(e);
        if (!head || e->time < head->e->time) { n->next = head; head = n; return; }
        ENode* cur = head;
        while (cur->next && cur->next->e->time <= e->time) cur = cur->next;
        n->next = cur->next; cur->next = n;
    }

    Event* peek() { return head ? head->e : nullptr; }

    Event* popEvent() {
        if (!head) return nullptr;
        ENode* t = head;
        head = head->next;
        Event* e = t->e;
        delete t;
        return e;
    }

    bool isEmpty() { return head == nullptr; }
};

#endif
#pragma once

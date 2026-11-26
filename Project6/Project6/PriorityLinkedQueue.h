#ifndef PRIORITY_LINKED_QUEUE_H
#define PRIORITY_LINKED_QUEUE_H

#include <iostream>
using namespace std;

template <typename T>
class PriorityLinkedQueue {
public:
    struct Node {
        T data;
        int priority;
        Node* next;
        Node(T d, int p) : data(d), priority(p), next(nullptr) {}
    };
    Node* head;

public:
    PriorityLinkedQueue() : head(nullptr) {}
    ~PriorityLinkedQueue() {
        while (head) { Node* tmp = head; head = head->next; delete tmp; }
    }

    bool isEmpty() const { return head == nullptr; }

    void insert(T item, int priority = 0) {
        Node* n = new Node(item, priority);
        if (!head || priority < head->priority) { n->next = head; head = n; return; }
        Node* cur = head;
        while (cur->next && cur->next->priority <= priority) cur = cur->next;
        n->next = cur->next; cur->next = n;
    }

    T dequeue() {
        if (!head) throw "Queue empty";
        Node* tmp = head;
        T val = tmp->data;
        head = head->next;
        delete tmp;
        return val;
    }

    T peek() const { if (!head) throw "Queue empty"; return head->data; }

    void printQueue() const {
        Node* cur = head;
        while (cur) {
            cout << cur->data->ID << "(" << cur->priority << ") ";
            cur = cur->next;
        }
    }

    Node* frontNode() const { return head; } // Access for findVehicle
};

#endif
#pragma once

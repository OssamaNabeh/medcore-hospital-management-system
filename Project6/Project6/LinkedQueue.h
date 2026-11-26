#ifndef LINKEDQUEUE_H
#define LINKEDQUEUE_H

#include "Node.h"
#include <iostream>
using namespace std;

template <typename T>
class LinkedQueue {
private:
    Node<T>* front;
    Node<T>* rear;

public:
    LinkedQueue() : front(nullptr), rear(nullptr) {}

    bool isEmpty() const { return front == nullptr; }

    void enqueue(T value) {
        Node<T>* newNode = new Node<T>(value);
        if (isEmpty()) { front = rear = newNode; return; }
        rear->next = newNode;
        rear = newNode;
    }

    T dequeue() {
        if (isEmpty()) throw "Queue is empty";
        Node<T>* tmp = front;
        T val = tmp->data;
        front = front->next;
        delete tmp;
        if (!front) rear = nullptr;
        return val;
    }

    T peek() const {
        if (isEmpty()) throw "Queue is empty";
        return front->data;
    }

    void printQueue() const {
        Node<T>* temp = front;
        while (temp) {
            cout << temp->data->ID << " ";
            temp = temp->next;
        }
    }

    Node<T>* getFrontNode() const { return front; } // Access for findVehicle
};

#endif
#pragma once

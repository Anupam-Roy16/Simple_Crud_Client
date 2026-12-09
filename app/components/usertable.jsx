// import React from 'react';
import { Button, Link, Table } from "@heroui/react";
const Usertable = ({ users }) => {
  return (
    <Table>
      <Table.ScrollContainer>
        <Table.Content aria-label="Team members" className="min-w-[600px]">
          <Table.Header>
            <Table.Column isRowHeader>Name</Table.Column>
            <Table.Column>Role</Table.Column>
            <Table.Column>Email</Table.Column>
            <Table.Column>Actions</Table.Column>
          </Table.Header>
          <Table.Body>
            {users.map((user) => (
              <Table.Row key={user._id}>
                <Table.Cell>{user.username}</Table.Cell>
                <Table.Cell>{user.role}</Table.Cell>
                <Table.Cell>{user.email}</Table.Cell>
                <Table.Cell>
                    <Link href={`/users/${user._id}`}><Button variant="secondary">Details</Button></Link>
                    <Link href={`/users/${user._id}`}><Button variant="secondary">Edit</Button></Link>
                    <Link href={`/users/${user._id}`}><Button variant="danger">Delete</Button></Link>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
};

export default Usertable;

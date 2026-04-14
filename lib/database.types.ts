export type Database = {
  public: {
    Tables: {
      members: {
        Row: {
          id: string;
          name: string;
          emoji: string | null;
          color: string | null;
          family_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          emoji?: string | null;
          color?: string | null;
          family_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          emoji?: string | null;
          color?: string | null;
          family_id?: string;
          created_at?: string;
        };
      };
      events: {
        Row: {
          id: string;
          title: string;
          date: string;
          time: string | null;
          member_id: string | null;
          color: string | null;
          family_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          date: string;
          time?: string | null;
          member_id?: string | null;
          color?: string | null;
          family_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          date?: string;
          time?: string | null;
          member_id?: string | null;
          color?: string | null;
          family_id?: string;
          created_at?: string;
        };
      };
      chores: {
        Row: {
          id: string;
          title: string;
          assigned_to: string | null;
          created_by: string | null;
          due_date: string | null;
          status: "To Do" | "In Progress" | "Done";
          family_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          assigned_to?: string | null;
          created_by?: string | null;
          due_date?: string | null;
          status?: "To Do" | "In Progress" | "Done";
          family_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          assigned_to?: string | null;
          created_by?: string | null;
          due_date?: string | null;
          status?: "To Do" | "In Progress" | "Done";
          family_id?: string;
          created_at?: string;
        };
      };
      shopping_items: {
        Row: {
          id: string;
          item: string;
          aisle: string | null;
          added_by: string | null;
          checked: boolean;
          family_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          item: string;
          aisle?: string | null;
          added_by?: string | null;
          checked?: boolean;
          family_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          item?: string;
          aisle?: string | null;
          added_by?: string | null;
          checked?: boolean;
          family_id?: string;
          created_at?: string;
        };
      };
      messages: {
        Row: {
          id: string;
          from_member: string | null;
          text: string;
          family_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          from_member?: string | null;
          text: string;
          family_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          from_member?: string | null;
          text?: string;
          family_id?: string;
          created_at?: string;
        };
      };
    };
  };
};

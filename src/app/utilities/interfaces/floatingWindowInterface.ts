import FieldInterface from './field.interface';

export default interface FloatingWindowInterface {
  field: FieldInterface;
  action: string;
  type?: number;
}

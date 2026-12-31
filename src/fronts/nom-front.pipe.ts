import {
  BadRequestException,
  Injectable,
  type PipeTransform,
} from '@nestjs/common';
import { NOM_FRONT } from './front.js';

/** Refuse un nom de front qui ne respecte pas la forme attendue (400, sans écho de la valeur). */
@Injectable()
export class NomFrontPipe implements PipeTransform<string, string> {
  transform(value: string): string {
    if (!NOM_FRONT.test(value)) {
      throw new BadRequestException(
        'Le nom du front doit commencer par une lettre et ne contenir que des minuscules, chiffres et tirets.',
      );
    }
    return value;
  }
}

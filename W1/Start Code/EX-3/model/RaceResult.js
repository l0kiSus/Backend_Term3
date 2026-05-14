import Duration from "./Duration.js";
/**
 * This class handle a single race time for a given particicpant and sport type
 */
export class RaceResult {

     /**
      * Participant identifier.
      * @type {string}
      * @private
      */
     _participantId;

     /**
      * Sport type.
      * @type {string}
      * @private
      */
     _sport;

     /**
      * Race duration.
      * @type {Duration}
      * @private
      */
     _duration;

     /**
      * Creates a new RaceResult.
      * @parem {string} participantId - Participant ID.
      * @parem {string} sport - Sport type.
      * @parem {Duration} duration - Race duration.
      */
     constructor(participantId, sport, duration) {
          this._participantId = participantId;
          this._sport = sport;
          this._duration = duration;
     }
}